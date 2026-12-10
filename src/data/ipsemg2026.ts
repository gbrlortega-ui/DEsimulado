import { Question } from '../types';

// IPSEMG 2026 (MG) — residência médica (acesso direto). 100 questões, 4 alternativas.
// Gabarito conferido no gabarito do AjudaMédico; explicações com texto próprio.

export const IPSEMG_2026_QUESTIONS: Question[] = [
  {
    "id": "ipsemg2026-1",
    "topography": "16",
    "module": "Cirurgia",
    "text": "A esterilização de materiais cirúrgicos críticos termossensíveis exige métodos que garantam a eliminação de toda vida microbiana, incluindo esporos, sem danificar o instrumental. Considere um cenário onde se deve escolher o método para esterilizar endoscópios flexíveis e componentes óticos sensíveis.\n\nAssinale a opção que descreve corretamente o agente físico-químico e seu mecanismo de ação principal para este fim.",
    "options": [
      "O glutaraldeído a 2%, que promove a alquilação de proteínas e ácidos nucleicos, necessitando de imersão por apenas 20 minutos para atingir o nível de esterilização completa (esporicida).",
      "O óxido de etileno, que atua por oxidação direta da parede celular, sendo o método mais rápido disponível, com ciclo total inferior a 1 hora, ideal para uso imediato em urgências.",
      "O plasma de peróxido de hidrogênio, que atua através da geração de radicais livres em baixa temperatura, sendo eficaz e atóxico, mas com limitações de penetração em lúmens muito longos e estreitos de celulose.",
      "O calor úmido sob pressão (autoclave), que desnatura proteínas e funde lipídeos de membrana, sendo o método de escolha para óticas devido à sua baixa agressividade térmica."
    ],
    "correctAnswer": 2,
    "explanation": "Endoscópios flexíveis e óticas são artigos críticos termossensíveis: não toleram autoclave. O plasma de peróxido de hidrogênio esteriliza em baixa temperatura (~45–55 °C) pela formação de radicais livres que destroem membranas, enzimas e ácidos nucleicos; o ciclo é curto, não deixa resíduo tóxico (os produtos finais são água e oxigênio), mas penetra mal em lúmens longos e estreitos e não pode ser usado com celulose (papel, tecido), que absorve o peróxido.",
    "commentary": "Glutaraldeído (A): a 2% é desinfetante de alto nível em ~20–30 minutos; a esterilização (ação esporicida) exige imersão de cerca de 8–10 horas.\n\nÓxido de etileno (B): age por alquilação (não por oxidação) e tem ciclo longo, de várias horas, somado à aeração para remover resíduos tóxicos — inadequado para uso imediato.\n\nAutoclave (D): o calor úmido sob pressão (121–134 °C) é o método de escolha para artigos termorresistentes; danifica óticas e endoscópios flexíveis.",
    "reference": "ANVISA – RDC nº 15/2012 (processamento de produtos para saúde); SOBECC – Diretrizes de práticas em enfermagem cirúrgica e processamento de produtos para saúde",
    "tags": [
      "esterilização",
      "plasma de peróxido de hidrogênio",
      "centro cirúrgico",
      "controle de infecção"
    ],
    "tip": "Termossensível + rápido + atóxico = plasma de H₂O₂ (mas não serve para celulose nem lúmen muito longo)."
  },
  {
    "id": "ipsemg2026-2",
    "topography": "9",
    "topic": "Transfusão sanguínea",
    "module": "Cirurgia",
    "text": "Durante uma cirurgia de aneurisma de aorta abdominal, um paciente recebe múltiplas unidades de hemácias e desenvolve sangramento microvascular difuso (nappe) em todo o campo cirúrgico, apesar da hemostasia mecânica adequada. O coagulograma intraoperatório revela alargamento do INR e do aPTT, com fibrinogênio < 100 mg/dL.\n\nDiante deste quadro de Coagulopatia Dilucional e consumo de fatores, o hemocomponente mais específico para repor o fibrinogênio e corrigir a hemostasia é:",
    "options": [
      "O Plasma Fresco Congelado (PFC), pois é o único que contém todos os fatores de coagulação, embora exija grandes volumes para correção do fibrinogênio.",
      "O Concentrado de Plaquetas, visto que a trombocitopenia é a causa primária de sangramento difuso em transfusões maciças.",
      "O Crioprecipitado, pois contém altas concentrações de fibrinogênio, Fator VIII, Fator de von Willebrand e Fator XIII em pequeno volume.",
      "O Concentrado de Complexo Protrombínico, que repõe especificamente os fatores vitamina K dependentes (II, VII, IX, X), sendo superior ao crioprecipitado."
    ],
    "correctAnswer": 2,
    "explanation": "Na coagulopatia da transfusão maciça com fibrinogênio < 100 mg/dL (alvo usual > 150–200 mg/dL), a reposição mais específica é o crioprecipitado: em pequeno volume concentra fibrinogênio, fator VIII, fator de von Willebrand e fator XIII. Uma unidade por 10 kg eleva o fibrinogênio em cerca de 50 mg/dL.",
    "commentary": "Plasma fresco congelado (A): contém todos os fatores, mas em concentração baixa; para corrigir hipofibrinogenemia exigiria grandes volumes, com risco de sobrecarga — não é o mais específico.\n\nConcentrado de plaquetas (B): trata plaquetopenia, que não é o distúrbio descrito (INR, TTPa e fibrinogênio alterados).\n\nComplexo protrombínico (D): repõe fatores dependentes de vitamina K (útil na reversão de varfarina), mas não contém fibrinogênio.",
    "reference": "Ministério da Saúde – Guia para uso de hemocomponentes, 2ª ed. (2015)",
    "tags": [
      "transfusão maciça",
      "crioprecipitado",
      "fibrinogênio",
      "coagulopatia",
      "hemoterapia"
    ],
    "tip": "Fibrinogênio baixo = crioprecipitado (ou concentrado de fibrinogênio)."
  },
  {
    "id": "ipsemg2026-3",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Cirurgia",
    "text": "A Norma Regulamentadora 32 (NR-32) estabelece diretrizes para a segurança e saúde dos trabalhadores em serviços de saúde, impactando diretamente a rotina do centro cirúrgico.\n\nEm relação à prevenção de acidentes com materiais perfurocortantes e exposição a material biológico, a conduta mandatória é:",
    "options": [
      "A vacinação contra Hepatite B é recomendada, mas a comprovação da imunidade através da sorologia (anti-HBs) é facultativa para cirurgiões que assinam termo de responsabilidade.",
      "O uso de luvas de procedimento sobrepostas às luvas estéreis (dupla luva) é contraindicado pela NR-32 devido à perda de sensibilidade tátil, exceto em cirurgias ortopédicas de grande porte.",
      "O reencape de agulhas utilizando a técnica de \"mão única\" ou \"pesca\" é permitido em situações de urgência onde o descarte imediato não é viável, visando a proteção da equipe de limpeza.",
      "A utilização de dispositivos de segurança em todos os materiais perfurocortantes, sendo vedado o reencape manual de agulhas, devendo o descarte ocorrer em recipientes rígidos, estanque e resistentes a pontuação e ruptura, localizados no ponto de geração do resíduo."
    ],
    "correctAnswer": 3,
    "explanation": "A NR-32 veda o reencape e a desconexão manual de agulhas, exige que os perfurocortantes sejam descartados em recipientes rígidos, estanques e resistentes à punctura e ruptura, situados próximos ao local de uso, e prevê a adoção de materiais com dispositivo de segurança (perfurocortantes com proteção, regulamentados pela Portaria MTE 1.748/2011).",
    "commentary": "Vacinação contra hepatite B (A): a NR-32 assegura vacinação gratuita contra hepatite B, tétano e difteria; o controle sorológico da imunidade (anti-HBs) faz parte do programa e não há 'termo de responsabilidade' que dispense o cirurgião.\n\nDupla luva (B): a NR-32 não a proíbe; o uso de duas luvas estéreis é recomendado em várias cirurgias para reduzir exposição a sangue.\n\nReencape (C): o reencape manual é vedado pela NR-32, mesmo em urgência; o descarte deve ser imediato no coletor.",
    "reference": "Ministério do Trabalho – Norma Regulamentadora 32 (NR-32); Portaria MTE nº 1.748/2011",
    "tags": [
      "NR-32",
      "acidente com perfurocortante",
      "saúde do trabalhador",
      "biossegurança"
    ],
    "tip": "NR-32: reencapar agulha é proibido, sempre."
  },
  {
    "id": "ipsemg2026-4",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "A escolha do fio de sutura adequado é vital para o sucesso da cirurgia, dependendo do tempo de absorção e da reação tecidual. Analise as afirmativas sobre as propriedades dos fios cirúrgicos:\n\nI. O Poliglecaprone 25 (Monocryl) é um fio monofilamentar absorvível de rápida absorção (perda de força tênsil em 14-21 dias), ideal para fechamento de pele subcuticular e tecidos que cicatrizam rapidamente.\nII. A Polidioxanona (PDS) é um fio monofilamentar absorvível de longa duração, mantendo força tênsil por até 6 semanas ou mais, sendo indicado para fechamento de aponeuroses em pacientes com risco de cicatrização lenta (ex: oncológicos, desnutridos).\nIII. O Algodão e a Seda são fios inabsorvíveis multifilamentares que provocam intensa reação inflamatória tecidual e têm maior capilaridade, aumentando o risco de infecção e formação de granulomas em feridas contaminadas.\n\nEstá correto o que se afirma em:",
    "options": [
      "I e II, apenas.",
      "II e III, apenas.",
      "I e III, apenas.",
      "I, II e III."
    ],
    "correctAnswer": 3,
    "explanation": "As três afirmativas estão corretas. Poliglecaprone 25 (Monocryl) é monofilamentar absorvível de curta duração (perde a maior parte da força em 2–3 semanas), bom para sutura intradérmica. Polidioxanona (PDS) é monofilamentar absorvível de longa duração (força tênsil por ~6 semanas, absorção em ~6 meses), adequada para aponeurose em pacientes com cicatrização lenta. Seda e algodão são inabsorvíveis multifilamentares, de alta reatividade e capilaridade, que favorecem infecção e granuloma em ferida contaminada.",
    "commentary": "I e II apenas (A): exclui a III, que está correta — seda e algodão são os fios mais reativos.\n\nII e III apenas (B): exclui a I, que descreve corretamente o Monocryl.\n\nI e III apenas (C): exclui a II, que descreve corretamente o PDS.",
    "reference": "Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed.; Goffi – Técnica Cirúrgica",
    "tags": [
      "fios cirúrgicos",
      "técnica cirúrgica",
      "cicatrização"
    ],
    "tip": "Multifilamentar natural (seda, algodão) = mais reação e mais infecção."
  },
  {
    "id": "ipsemg2026-5",
    "topography": "16",
    "module": "Cirurgia",
    "text": "A escolha da incisão cirúrgica deve respeitar as linhas de força da pele (Linhas de Langer) para melhor resultado estético e funcional, além de garantir exposição adequada. Sobre as incisões abdominais, registre V, para as afirmativas verdadeiras, e F, para as falsas:\n\n( ) A incisão de Pfannenstiel é uma incisão transversal suprapúbica que oferece excelente resultado estético e menor risco de hérnia incisional em comparação à incisão mediana infraumbilical, sendo amplamente usada em ginecologia e urologia.\n( ) A incisão de Kocher (subcostal direita) é classicamente utilizada para colecistectomias abertas e cirurgias do trato biliar, porém secciona o músculo reto abdominal e pode lesionar nervos intercostais, resultando em maior dor pós-operatória e atrofia muscular.\n( ) A incisão mediana oferece a vantagem de ser rápida, pouco sangrante (pois passa pela linha alba avascular) e extensível proximal ou distalmente, sendo a escolha padrão para laparotomias exploradoras de trauma e emergência.\n( ) A incisão de McBurney, utilizada para apendicectomia, é uma incisão oblíqua no quadrante inferior direito que envolve a secção transversal ampla dos músculos oblíquos e transverso, o que aumenta o risco de eventração.\n\nApós análise, assinale a alternativa que apresenta a sequência correta dos itens acima, de cima para baixo:",
    "options": [
      "V, V, V, F.",
      "F, V, F, V.",
      "V, V, F, V.",
      "V, F, V, F."
    ],
    "correctAnswer": 3,
    "explanation": "Pfannenstiel (transversal suprapúbica, sem seccionar os retos) tem ótimo resultado estético e menos hérnia incisional (V). A mediana é rápida, pouco sangrante (linha alba) e extensível — padrão no trauma (V). A McBurney é uma incisão de divulsão (muscle-splitting): as fibras dos oblíquos e do transverso são afastadas no sentido de suas fibras, sem secção transversal, e por isso a eventração é rara (F). A banca considerou F o item da incisão de Kocher, argumentando que as incisões transversais/oblíquas causam menos dor e menos complicação respiratória que as longitudinais. Sequência oficial: V, F, V, F.",
    "commentary": "V, V, V, F (A): considera verdadeiro o item de Kocher, que a banca julgou falso.\n\nF, V, F, V (B): nega Pfannenstiel e a mediana, que estão corretos, e aceita o erro da McBurney.\n\nV, V, F, V (C): nega a mediana e aceita o erro da McBurney (é incisão de divulsão, não de secção).\n\nObservação: a incisão de Kocher de fato secciona o reto abdominal e pode lesar nervos intercostais; o ponto falso, na visão da banca, é atribuir a ela maior dor pós-operatória. O item é discutível, mas a única alternativa compatível com os outros três itens é a D.",
    "reference": "Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed.; Goffi – Técnica Cirúrgica",
    "tags": [
      "incisões abdominais",
      "técnica cirúrgica",
      "parede abdominal"
    ],
    "tip": "McBurney = divulsão das fibras (muscle-splitting), não secção."
  },
  {
    "id": "ipsemg2026-6",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "O protocolo ATLS (Advanced Trauma Life Support) estabelece prioridades de tratamento baseadas na gravidade das lesões e na fisiologia do trauma.\n\nConsiderando as atualizações recentes e as particularidades fisiopatológicas em populações específicas (gestantes e trauma raquimedular), assinale a alternativa que descreve corretamente a conduta e os mecanismos envolvidos:",
    "options": [
      "Devido à hipervolemia fisiológica da gestação, a mãe prioriza o fluxo sanguíneo para o útero em situações de hipovolemia; portanto, a bradicardia fetal e a acidose ocorrem apenas tardiamente, após a mãe apresentar hipotensão sistêmica franca.",
      "A intubação nasotraqueal às cegas é a via de escolha preferencial em pacientes com sinais de fratura de base de crânio (como o sinal de Battle ou equimose periorbital), pois evita a manipulação da coluna cervical necessária na laringoscopia direta.",
      "A presença de hemorragia externa exsanguinante altera a sequência clássica para C-ABC, onde o controle do sangramento precede a via aérea; em gestantes, a vasoconstrição uterina mediada por catecolaminas pode causar sofrimento fetal grave e óbito mesmo na presença de sinais vitais maternos aparentemente normais.",
      "O choque medular é uma entidade hemodinâmica caracterizada por hipotensão e bradicardia devido à perda do tônus simpático, enquanto o choque neurogênico refere-se estritamente à perda transitória da função neurológica (arreflexia e flacidez) após a lesão anatômica da medula."
    ],
    "correctAnswer": 2,
    "explanation": "Na hemorragia externa exsanguinante, o ATLS (10ª ed.) prioriza o controle do sangramento antes da via aérea (xABCDE/C-ABC). Na gestante, a hipervolemia fisiológica permite perder até 30–35% da volemia antes de surgir hipotensão; nesse intervalo, a vasoconstrição uterina mediada por catecolaminas desvia sangue do útero e o feto pode estar em sofrimento grave com sinais vitais maternos 'normais'.",
    "commentary": "Prioridade do fluxo uterino (A): ocorre o inverso — a mãe preserva a própria circulação à custa do útero, e o sofrimento fetal é precoce, antes da hipotensão materna.\n\nIntubação nasotraqueal (B): é contraindicada na suspeita de fratura de base de crânio (risco de passagem intracraniana da cânula); a via de escolha é orotraqueal com estabilização cervical.\n\nChoque medular x neurogênico (D): os conceitos estão trocados — choque neurogênico é o hemodinâmico (hipotensão e bradicardia por perda simpática), e choque medular é a perda transitória de reflexos e tônus.",
    "reference": "American College of Surgeons – ATLS, 10ª ed. (2018)",
    "tags": [
      "ATLS",
      "trauma na gestante",
      "hemorragia exsanguinante",
      "trauma"
    ],
    "tip": "Gestante: a hipotensão materna é tardia; o feto sofre antes."
  },
  {
    "id": "ipsemg2026-7",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Em uma cirurgia de ressecção pancreática (duodenopancreatectomia), opta-se pela colocação de drenos junto à anastomose pancreato-jejunal para monitorar fístulas.\n\nA escolha do tipo de dreno e o cuidado pós-operatório correto são:",
    "options": [
      "Drenos abertos (Penrose) são mandatórios em cirurgia pancreática, pois a sucção dos sistemas fechados pode \"aspirar\" a anastomose e provocar a fístula que se pretende monitorar.",
      "Drenos rígidos tubulares conectados a sifonagem em selo d'água são necessários devido à proximidade com o diafragma e risco de pneumotórax.",
      "Drenos de sucção fechada (sistema ativo, ex: Blake ou Jackson-Pratt) são preferíveis aos drenos abertos (Penrose), pois permitem a quantificação precisa do débito, protegem a pele de enzimas irritativas e reduzem o risco de infecção retrógrada.",
      "A remoção do dreno deve ser realizada rotineiramente no 3º dia pós-operatório, independentemente do volume ou dosagem de amilase, para evitar colonização bacteriana do trajeto."
    ],
    "correctAnswer": 2,
    "explanation": "Quando se drena a anastomose pancreatojejunal, prefere-se dreno de sucção fechada (Blake, Jackson-Pratt): permite medir o débito e dosar amilase no líquido (diagnóstico de fístula pela definição do ISGPS), protege a pele das enzimas e reduz a infecção ascendente em comparação ao Penrose aberto.",
    "commentary": "Penrose obrigatório (A): drenos abertos não são mandatórios; a sucção fechada é segura e não 'provoca' fístula.\n\nSelo d'água (B): é sistema de drenagem torácica; não se aplica à cavidade abdominal.\n\nRetirada no 3º dia (D): a retirada precoce é recomendada quando o débito é baixo e a amilase do dreno é baixa — e não independentemente desses dados.",
    "reference": "Bassi et al. – ISGPS: definição e graduação da fístula pancreática pós-operatória (2016)",
    "tags": [
      "duodenopancreatectomia",
      "drenos cirúrgicos",
      "fístula pancreática",
      "cirurgia geral"
    ],
    "tip": "Dreno fechado = mede débito e amilase; retirar cedo só se ambos baixos."
  },
  {
    "id": "ipsemg2026-8",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "A reanimação de controle de danos (Damage Control Resuscitation) preconiza estratégias específicas para evitar a tríade letal no trauma grave. Analise as afirmativas a seguir sobre os protocolos atuais de transfusão maciça e reanimação:\n\nI. A transfusão maciça deve almejar uma proporção de 1:1:1 entre concentrado de hemácias, plasma fresco congelado e plaquetas, mimetizando o sangue total para prevenir coagulopatia dilucional.\nII. A hipotensão permissiva (alvo de PAS 80-90 mmHg) é indicada em traumas penetrantes sem lesão cerebral traumática (TCE), para minimizar o rompimento de coágulos formados até o controle cirúrgico da hemorragia.\nIII. O uso de ácido tranexâmico deve ser iniciado preferencialmente nas primeiras 3 horas após o trauma, na dose de 1g em 10 minutos seguido de 1g em 8 horas, conforme estudo CRASH-2.\n\nEstá correto o que se afirma em:",
    "options": [
      "II e III, apenas.",
      "I e III, apenas.",
      "I, II e III.",
      "I e II, apenas."
    ],
    "correctAnswer": 2,
    "explanation": "Todas estão corretas. Na reanimação de controle de danos: transfusão balanceada 1:1:1 (hemácias:plasma:plaquetas) para evitar coagulopatia dilucional; hipotensão permissiva (PAS ~80–90 mmHg) no trauma penetrante sem TCE até o controle cirúrgico do sangramento; e ácido tranexâmico nas primeiras 3 horas (1 g em 10 min + 1 g em 8 h), conforme o CRASH-2 — depois de 3 horas o benefício some e pode haver aumento de mortalidade.",
    "commentary": "II e III apenas (A): exclui a proporção 1:1:1, que é a base da transfusão maciça atual (PROPPR).\n\nI e III apenas (B): exclui a hipotensão permissiva, recomendada no trauma penetrante sem TCE.\n\nI e II apenas (D): exclui o ácido tranexâmico, cujo esquema e janela de 3 horas estão corretos.",
    "reference": "American College of Surgeons – ATLS, 10ª ed.; CRASH-2 Collaborators, Lancet 2010; Holcomb et al. – PROPPR, JAMA 2015",
    "tags": [
      "controle de danos",
      "transfusão maciça",
      "ácido tranexâmico",
      "hipotensão permissiva",
      "trauma"
    ],
    "tip": "Tríade letal = hipotermia + acidose + coagulopatia."
  },
  {
    "id": "ipsemg2026-9",
    "topography": "16",
    "module": "Cirurgia",
    "text": "O pneumoperitônio com dióxido de carbono (CO2) é essencial para a cirurgia laparoscópica, mas causa alterações fisiológicas sistêmicas. Em um paciente idoso com Doença Pulmonar Obstrutiva Crônica (DPOC) grave, a insuflação abdominal com pressão intra-abdominal de 15 mmHg pode precipitar descompensação respiratória.\n\nO mecanismo fisiopatológico principal e a alteração gasométrica esperada são:",
    "options": [
      "Diminuição da resistência vascular sistêmica devido à compressão da aorta, causando hipotensão e acidose metabólica lática por baixo débito, sem alterações significativas do CO2 arterial.",
      "Risco aumentado de embolia gasosa maciça por CO2, que é insolúvel no sangue, causando bloqueio da artéria pulmonar e hipoxemia súbita refratária.",
      "Alcalose respiratória compensatória devido à hiperventilação mecânica reflexa induzida pela irritação peritoneal do gás.",
      "Aumento da pressão intratorácica com elevação do diafragma, reduzindo a complacência pulmonar e a capacidade residual funcional (CRF), associado à absorção sistêmica de CO2, levando à acidose respiratória e hipercapnia."
    ],
    "correctAnswer": 3,
    "explanation": "O pneumoperitônio eleva o diafragma e a pressão intratorácica, reduz a complacência pulmonar e a capacidade residual funcional e aumenta o espaço morto; ao mesmo tempo, o CO₂ é absorvido pelo peritônio. No DPOC grave, que não consegue aumentar a ventilação para eliminar o excesso, surge hipercapnia com acidose respiratória.",
    "commentary": "Queda da resistência vascular (A): o pneumoperitônio aumenta a resistência vascular sistêmica, e a alteração gasométrica típica é respiratória (hipercapnia), não metabólica.\n\nEmbolia por CO₂ (B): o CO₂ é muito solúvel no sangue — por isso é usado; a embolia é rara e não é o mecanismo principal da descompensação no DPOC.\n\nAlcalose respiratória (C): o resultado é o oposto — retenção de CO₂ e acidose respiratória.",
    "reference": "Miller – Anestesia, 9ª ed.; Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed.",
    "tags": [
      "pneumoperitônio",
      "laparoscopia",
      "DPOC",
      "acidose respiratória",
      "anestesiologia"
    ],
    "tip": "Laparoscopia: CO₂ absorvido + diafragma alto = hipercapnia."
  },
  {
    "id": "ipsemg2026-10",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Um paciente vítima de acidente automobilístico dá entrada na emergência hipotenso (PA 70/40 mmHg), com pele quente e seca, bradicárdico (FC 50 bpm) e sem resposta motora nos membros inferiores. A reposição volêmica inicial não elevou a pressão arterial significativamente.\n\nO padrão hemodinâmico descrito e a droga vasoativa de primeira linha para o manejo desta condição, após a otimização volêmica, são:",
    "options": [
      "Choque séptico de início precoce devido à translocação bacteriana abdominal; a droga de escolha é a noradrenalina associada a corticoide.",
      "Choque neurogênico, caracterizado pela perda do tônus simpático e vasodilatação periférica maciça; a droga de escolha é a noradrenalina (ou dopamina), para restaurar o tônus vascular.",
      "Choque obstrutivo por tamponamento cardíaco, impedindo o retorno venoso; a conduta é a pericardiocentese, não drogas vasoativas.",
      "Choque hipovolêmico grau IV, com resposta paradoxal bradicárdica (Reflexo de Bezold-Jarisch); a droga de escolha é a adrenalina para suporte inotrópico."
    ],
    "correctAnswer": 1,
    "explanation": "Hipotensão com bradicardia, pele quente e seca e déficit motor após trauma raquimedular configuram choque neurogênico: a lesão (geralmente acima de T6) interrompe o simpático, causando vasodilatação e perda da taquicardia reflexa. Depois de excluir hemorragia e repor volume com cautela, usa-se vasopressor (noradrenalina, ou dopamina) e atropina se bradicardia sintomática.",
    "commentary": "Choque séptico (A): não há foco infeccioso, e o quadro surge logo após o trauma.\n\nTamponamento (C): causaria taquicardia, turgência jugular e abafamento de bulhas, e não explicaria o déficit motor.\n\nChoque hipovolêmico grau IV (D): cursa com taquicardia intensa e pele fria e pegajosa; a bradicardia com pele quente aponta para perda simpática.",
    "reference": "American College of Surgeons – ATLS, 10ª ed. (2018)",
    "tags": [
      "choque neurogênico",
      "trauma raquimedular",
      "trauma",
      "choque"
    ],
    "tip": "Hipotensão + bradicardia + pele quente após trauma = choque neurogênico."
  },
  {
    "id": "ipsemg2026-11",
    "topography": "16",
    "module": "Cirurgia",
    "text": "O uso de tecnologias de energia para hemostasia e dissecção é onipresente na cirurgia moderna. Sobre os mecanismos de ação e riscos associados ao bisturi harmônico (ultrassônico) e ao eletrocautério monopolar, registre V, para as afirmativas verdadeiras, e F, para as falsas:\n\n( ) O bisturi harmônico realiza corte e coagulação através da vibração mecânica de alta frequência (55.500 Hz), desnaturando proteínas por transferência de energia mecânica para térmica, operando em temperaturas menores que o eletrocautério, o que reduz o dano térmico lateral.\n( ) No eletrocautério monopolar, a corrente elétrica flui do gerador para o instrumento ativo, atravessa o corpo do paciente e retorna ao gerador através da placa de dispersão; o risco de queimadura na placa ocorre se houver descolamento parcial, aumentando a densidade de corrente naquele ponto.\n( ) O efeito de \"acoplamento capacitivo\" (capacitive coupling) é um risco exclusivo do bisturi bipolar, onde a corrente é induzida em outros condutores próximos, podendo causar queimaduras viscerais inadvertidas fora do campo de visão.\n( ) O bisturi harmônico não interfere em marca-passos cardíacos pois não utiliza corrente elétrica para atravessar o tecido, diferentemente do monopolar, que exige cuidados como uso no modo bipolar ou colocação da placa longe do dispositivo cardíaco.\n\nApós análise, assinale a alternativa que apresenta a sequência correta dos itens acima, de cima para baixo:",
    "options": [
      "F, V, F, V.",
      "V, V, V, F.",
      "V, F, V, F.",
      "V, V, F, V."
    ],
    "correctAnswer": 3,
    "explanation": "O bisturi harmônico vibra a ~55,5 kHz, converte energia mecânica em calor (< 100 °C) e causa menos dano lateral (V). No monopolar, a corrente atravessa o paciente e volta pela placa; se a placa se descola parcialmente, a densidade de corrente aumenta e queima a pele (V). O acoplamento capacitivo é risco do monopolar, não do bipolar (F). O harmônico não faz corrente atravessar o tecido e por isso não interfere em marca-passo (V).",
    "commentary": "F, V, F, V (A): nega a afirmativa correta sobre o mecanismo do bisturi harmônico.\n\nV, V, V, F (B): aceita o acoplamento capacitivo como exclusivo do bipolar (é do monopolar) e nega a segurança do harmônico em portadores de marca-passo.\n\nV, F, V, F (C): nega a descrição correta do circuito monopolar e da queimadura na placa.",
    "reference": "Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed. (Energia em cirurgia); SAGES – Fundamental Use of Surgical Energy (FUSE)",
    "tags": [
      "energia em cirurgia",
      "bisturi harmônico",
      "eletrocautério",
      "técnica cirúrgica"
    ],
    "tip": "Acoplamento capacitivo = monopolar."
  },
  {
    "id": "ipsemg2026-12",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Paciente chega com ferimento por arma branca no hemitórax esquerdo, 5º espaço intercostal. A drenagem torácica inicial revela saída imediata de 1.600 mL de sangue. O paciente apresenta taquicardia e hipotensão transitória.\n\nA conduta cirúrgica imediata indicada para este caso de hemotórax maciço é:",
    "options": [
      "Toracotomia exploradora de urgência, pois o débito inicial > 1.500 mL é um critério clássico de indicação operatória para controle de hemorragia (vasos intercostais, mamária interna ou pulmonares).",
      "Realizar pleuroscopia (videotoracoscopia) diagnóstica antes de qualquer procedimento aberto, para confirmar a origem do sangramento e tentar hemostasia minimamente invasiva.",
      "Manter drenagem em selo d'água e observar, pois o pulmão expandido pode tamponar o sangramento, indicando cirurgia apenas se o débito persistir > 200 mL/h por 4 horas.",
      "Realizar autotransfusão do sangue drenado e encaminhar o paciente para arteriografia e embolização das artérias intercostais."
    ],
    "correctAnswer": 0,
    "explanation": "Hemotórax maciço: drenagem inicial > 1.500 mL de sangue (ou > 200 mL/h por 2–4 horas) indica toracotomia, ainda mais com instabilidade hemodinâmica. A ferida no 5º espaço intercostal esquerdo pode envolver coração, grandes vasos, mamária interna ou intercostais.",
    "commentary": "Videotoracoscopia (B): reservada ao paciente estável (por exemplo, hemotórax retido); não é a conduta no hemotórax maciço com instabilidade.\n\nObservação (C): o débito inicial > 1.500 mL já é critério de toracotomia; não se espera débito persistente.\n\nArteriografia (D): o paciente instável não deve ir à radiologia intervencionista; a autotransfusão pode ser adjuvante, não substitui a cirurgia.",
    "reference": "American College of Surgeons – ATLS, 10ª ed. (2018)",
    "tags": [
      "hemotórax maciço",
      "toracotomia",
      "trauma torácico",
      "trauma"
    ],
    "tip": "Toracotomia: > 1.500 mL na drenagem ou > 200 mL/h por 2–4 h."
  },
  {
    "id": "ipsemg2026-13",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Durante a fase proliferativa da cicatrização de uma anastomose intestinal, a integridade da linha de sutura depende crucialmente da síntese e deposição de colágeno.\n\nO fator bioquímico que atua como cofator essencial para a enzima lisil-hidroxilase, permitindo a hidroxilação da prolina e lisina e, consequentemente, a formação das ligações cruzadas (cross-linking) que conferem força tênsil ao colágeno, é:",
    "options": [
      "O ácido ascórbico (Vitamina C), cuja deficiência leva à produção de procolágeno instável e não secretado, resultando em maior risco de deiscência.",
      "A Vitamina A, que reverte os efeitos inibitórios dos corticosteroides na inflamação, mas não participa da reação de hidroxilação do colágeno.",
      "O oxigênio molecular hiperbárico, que substitui a necessidade de vitaminas na hidroxilação em ambientes anaeróbicos de infecção grave.",
      "O íon Zinco, que atua exclusivamente na fase inflamatória como estabilizador de membrana lisossômica, sem papel direto na estruturação do colágeno."
    ],
    "correctAnswer": 0,
    "explanation": "A vitamina C (ácido ascórbico) é cofator da prolil- e da lisil-hidroxilase, que hidroxilam prolina e lisina no pró-colágeno. Sem hidroxilação, a tripla hélice é instável e as ligações cruzadas não se formam — a cicatriz e a anastomose ficam frágeis (escorbuto), com maior risco de deiscência.",
    "commentary": "Vitamina A (B): de fato reverte o efeito anti-inflamatório dos corticoides na cicatrização, mas não é cofator da hidroxilação.\n\nOxigênio hiperbárico (C): o O₂ é substrato da hidroxilação, mas não substitui a vitamina C.\n\nZinco (D): é cofator de várias enzimas (incluindo metaloproteinases) e participa da proliferação celular; não age 'exclusivamente' na fase inflamatória.",
    "reference": "Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed. (Cicatrização de feridas)",
    "tags": [
      "cicatrização",
      "colágeno",
      "vitamina C",
      "anastomose"
    ],
    "tip": "Vitamina C = hidroxilação da prolina/lisina = colágeno firme."
  },
  {
    "id": "ipsemg2026-14",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "A deiscência da aponeurose abdominal (evisceração coberta ou exposta) é uma complicação grave que ocorre geralmente entre o 5º e 10º dia pós-operatório.\n\nAssinale a alternativa que apresenta o sinal clínico premonitório clássico (\"sinal sentinela\") que antecede a visualização da deiscência fascial completa.",
    "options": [
      "A saída súbita de grande quantidade de secreção serossanguinolenta (\"água de carne\") pela ferida operatória, indicando a perda da integridade do fechamento fascial.",
      "O aparecimento de febre alta (>39°C) com calafrios, indicando abscesso intracavitário que empurra a parede abdominal.",
      "A interrupção do trânsito intestinal com distensão abdominal paradoxal, sugerindo encarceramento de alça na falha aponeurótica.",
      "A formação de um hematoma subcutâneo expansivo que disseca a pele, sem saída de secreção externa."
    ],
    "correctAnswer": 0,
    "explanation": "O sinal premonitório clássico da deiscência aponeurótica é a saída súbita de grande quantidade de líquido serossanguinolento ('água de carne') pela ferida, geralmente entre o 5º e o 10º dia, muitas vezes após esforço (tosse). Indica que o fechamento fascial se rompeu e precede a evisceração.",
    "commentary": "Febre alta (B): sugere infecção ou abscesso; não é o sinal sentinela da deiscência.\n\nDistensão com parada do trânsito (C): pode acompanhar encarceramento, mas não é o sinal clássico que antecede a deiscência.\n\nHematoma subcutâneo (D): é complicação de parede sem relação direta com a ruptura da aponeurose.",
    "reference": "Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed.",
    "tags": [
      "deiscência de aponeurose",
      "evisceração",
      "complicações pós-operatórias",
      "cirurgia geral"
    ],
    "tip": "Ferida com 'água de carne' no 5º–10º dia = pensar em deiscência."
  },
  {
    "id": "ipsemg2026-15",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Durante a laparotomia exploradora por trauma abdominal contuso, o cirurgião encontra um hematoma retroperitoneal não expansivo na Zona II (flancos/loja renal). O paciente está hemodinamicamente estável após a reanimação inicial.\n\nA conduta recomendada para este achado específico, segundo as diretrizes clássicas de trauma, é:",
    "options": [
      "Explorar o hematoma, realizar clampeamento preventivo do pedículo renal e abrir a fáscia de Gerota para inspeção direta do parênquima renal.",
      "Explorar obrigatoriamente todos os hematomas retroperitoneais, independentemente da zona ou estabilidade, para excluir lesões vasculares ocultas.",
      "Realizar exploração apenas se o hematoma for na Zona I (central/aórtica), mas hematomas de Zona II e III devem ser sempre drenados percutaneamente no intraoperatório.",
      "Não explorar o hematoma se não houver expansão ou pulsação, assumindo conduta conservadora para evitar a perda do tamponamento natural (efeito Gerota) e nefrectomia desnecessária."
    ],
    "correctAnswer": 3,
    "explanation": "No trauma contuso, hematoma de zona II (perirrenal) estável, não expansivo e não pulsátil não deve ser explorado: a fáscia de Gerota tampona o sangramento, e abri-la aumenta o risco de nefrectomia. A exploração é reservada a hematoma expansivo, pulsátil ou com instabilidade. Já no trauma penetrante, explora-se a zona II.",
    "commentary": "Explorar com clampeamento (A): conduta para hematoma expansivo ou instabilidade, não para hematoma estável no trauma contuso.\n\nExplorar todos (B): a regra é explorar sempre a zona I (central), mas não todos os hematomas de zona II e III no trauma contuso.\n\nDrenagem percutânea (C): não existe essa conduta intraoperatória; zona III (pélvica) contusa é manejada com tamponamento, fixação pélvica e angioembolização.",
    "reference": "Feliciano, Mattox, Moore – Trauma, 9ª ed.; American College of Surgeons – ATLS, 10ª ed.",
    "tags": [
      "hematoma retroperitoneal",
      "trauma abdominal",
      "trauma renal",
      "trauma"
    ],
    "tip": "Zona I: explora sempre. Zona II/III contusa estável: não explora."
  },
  {
    "id": "ipsemg2026-16",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Um paciente de 45 anos, sem comorbidades prévias, apresenta-se com hérnia inguinal encarcerada há 6 horas, irredutível, com dor local intensa, mas sem sinais sistêmicos de toxemia, febre ou irritação peritoneal. A pele sobre a hérnia está normal. Analise as afirmativas sobre a classificação da urgência e a conduta indicada:\n\nI. Trata-se de uma emergência cirúrgica imediata, exigindo operação dentro de minutos, pois o encarceramento equivale funcionalmente ao estrangulamento vascular desde o início.\nII. Pode-se tentar manobras de redução manual (táxis) sob analgesia/sedação; se houver sucesso na redução, a cirurgia pode ser convertida para um procedimento eletivo ou de urgência diferida.\nIII. Se a redução manual falhar ou houver suspeita de sofrimento de alça (estrangulamento), a cirurgia torna-se uma urgência, devendo ser realizada prontamente para evitar necrose intestinal.\n\nEstá correto o que se afirma em:",
    "options": [
      "II e III, apenas.",
      "III, apenas.",
      "I, II e III.",
      "I e II, apenas."
    ],
    "correctAnswer": 0,
    "explanation": "Hérnia encarcerada há poucas horas, sem sinais de estrangulamento (sem toxemia, febre, peritonite ou alteração da pele), permite tentar a redução manual (táxis) sob analgesia/sedação; se reduzir, a correção pode ser feita de forma eletiva ou diferida (II). Se a redução falhar ou houver suspeita de sofrimento de alça, a operação é urgente (III). Encarceramento não equivale a estrangulamento (I falsa).",
    "commentary": "III apenas (B): exclui a II — a táxis é aceita na hérnia encarcerada sem sinais de isquemia.\n\nI, II e III (C) e I e II (D): incluem a I, que é falsa — encarceramento significa apenas irredutibilidade, sem comprometimento vascular necessário.",
    "reference": "HerniaSurge Group – International guidelines for groin hernia management, Hernia 2018",
    "tags": [
      "hérnia inguinal",
      "hérnia encarcerada",
      "cirurgia geral"
    ],
    "tip": "Encarcerada ≠ estrangulada: sem sinais de isquemia, pode tentar táxis."
  },
  {
    "id": "ipsemg2026-17",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "As diretrizes modernas de jejum pré-operatório, consubstanciadas nos protocolos ERAS (Enhanced Recovery After Surgery) e ACERTO, desafiam o dogma tradicional do \"nada pela boca após a meia-noite\".\n\nConsiderando a resposta metabólica ao trauma e a fisiologia do esvaziamento gástrico em cirurgias eletivas sem contraindicações específicas (como obstrução ou gastroparesia grave), a conduta correta é:",
    "options": [
      "A ingestão de líquidos claros contendo carboidratos (maltodextrina) até 2 horas antes da indução anestésica é recomendada para atenuar a resistência insulínica pós-operatória e o catabolismo proteico, devendo-se respeitar o jejum de 6 a 8 horas para sólidos e leite não humano.",
      "A ingestão de líquidos é permitida até 4 horas antes da cirurgia, mas a adição de carboidratos deve ser evitada, pois aumenta a acidez gástrica e o volume residual, elevando o risco de pneumonite aspirativa (Síndrome de Mendelson).",
      "Para pacientes com obesidade mórbida, a abreviação do jejum com líquidos claros é formalmente contraindicada em qualquer cenário, sendo obrigatório o jejum absoluto de 8 horas para qualquer ingestão devido ao risco inaceitável de broncoaspiração.",
      "O jejum prolongado tradicional (8 a 12 horas) deve ser mantido como padrão-ouro em cirurgias de grande porte, pois a depleção total do glicogênio hepático é necessária para prevenir a hiperglicemia de estresse durante o ato cirúrgico."
    ],
    "correctAnswer": 0,
    "explanation": "Pelos protocolos ERAS e ACERTO, o paciente sem risco especial de aspiração pode ingerir líquido claro com carboidrato (maltodextrina a 12,5%) até 2 horas antes da anestesia, o que reduz a resistência insulínica e o catabolismo pós-operatórios; mantém-se jejum de 6–8 horas para sólidos e leite não humano.",
    "commentary": "Líquidos até 4 h sem carboidrato (B): o limite é de 2 h para líquidos claros, e a bebida com carboidrato não aumenta volume residual nem acidez de forma relevante.\n\nObesos (C): obesidade não contraindica a abreviação do jejum; estudos mostram esvaziamento gástrico semelhante.\n\nJejum prolongado (D): é justamente o dogma que os protocolos combatem — piora a resistência insulínica e a hiperglicemia de estresse.",
    "reference": "Projeto ACERTO – Aguilar-Nascimento et al. (2017); ASA – Practice guidelines for preoperative fasting (2023); ERAS Society guidelines",
    "tags": [
      "jejum pré-operatório",
      "ERAS",
      "ACERTO",
      "pré-operatório"
    ],
    "tip": "Líquido claro com carboidrato até 2 h antes; sólidos 6–8 h."
  },
  {
    "id": "ipsemg2026-18",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Um paciente submetido a uma retossigmoidectomia com anastomose colorretal baixa recebe uma ileostomia em alça de proteção. No pós-operatório tardio, apresenta prolapso da alça eferente do estoma, causando dificuldade no acoplamento da bolsa e ulcerações.\n\nA técnica cirúrgica original que, se negligenciada, predispõe mais fortemente a essa complicação (prolapso) e também à hérnia paracolostômica é:",
    "options": [
      "A confecção da ileostomia à esquerda do umbigo, contrariando a anatomia topográfica natural do íleo terminal.",
      "Abertura excessiva da aponeurose na confecção do estoma, permitindo a passagem frouxa da alça, associada à falta de fixação adequada do mesentério à parede abdominal.",
      "A exteriorização do estoma através do músculo reto abdominal, que, ao se contrair, \"empurra\" a alça para fora (efeito pistão).",
      "A isquemia do segmento intestinal exteriorizado por desvascularização excessiva do mesentério, levando à retração e posterior prolapso secundário."
    ],
    "correctAnswer": 1,
    "explanation": "Prolapso de estoma e hérnia paraestomal estão ligados principalmente a abertura aponeurótica excessiva (orifício maior que o necessário) e à falta de fixação da alça/mesentério à parede. Por isso se recomenda trepanação do tamanho justo (cerca de dois dedos) e fixação adequada.",
    "commentary": "Ileostomia à esquerda (A): a ileostomia de proteção é feita habitualmente à direita, mas o lado não é o principal fator de prolapso.\n\nTransretal (C): exteriorizar o estoma através do músculo reto é a técnica recomendada, pois reduz hérnia e prolapso — não é fator de risco.\n\nIsquemia (D): causa necrose e retração do estoma, não prolapso.",
    "reference": "Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed.; ASCRS – Clinical practice guidelines for ostomy surgery (2022)",
    "tags": [
      "estomas",
      "prolapso de estoma",
      "hérnia paraestomal",
      "coloproctologia"
    ],
    "tip": "Orifício aponeurótico grande = prolapso e hérnia paraestomal."
  },
  {
    "id": "ipsemg2026-19",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "A classificação da American Society of Anesthesiologists (ASA) é amplamente utilizada para estratificar o risco pré-operatório. Considere um paciente de 65 anos, hipertenso e diabético tipo 2 bem controlados com medicação oral, sem limitações funcionais significativas, escalado para uma colecistectomia videolaparoscópica eletiva.\n\nQual é a classificação ASA correta e o impacto na mortalidade perioperatória esperada?",
    "options": [
      "ASA I; paciente saudável, pois as doenças estão controladas e não geram sintomas atuais.",
      "ASA III; paciente com doença sistêmica grave, dado que diabetes e hipertensão são fatores de risco cardiovascular maiores independentemente do controle.",
      "ASA IV; paciente com doença sistêmica grave que representa ameaça constante à vida, exigindo monitoramento intensivo.",
      "ASA II; paciente com doença sistêmica leve a moderada, controlada, sem limitação funcional substancial; mortalidade baixa."
    ],
    "correctAnswer": 3,
    "explanation": "Hipertensão e diabetes bem controlados, sem limitação funcional, caracterizam doença sistêmica leve: ASA II. A mortalidade perioperatória associada é baixa.",
    "commentary": "ASA I (A): é o paciente saudável, sem doença sistêmica; doença controlada continua contando.\n\nASA III (B): exige doença sistêmica grave com limitação funcional (por exemplo, diabetes mal controlado, DPOC, IMC ≥ 40).\n\nASA IV (C): doença sistêmica grave que é ameaça constante à vida (por exemplo, IAM recente, sepse).",
    "reference": "American Society of Anesthesiologists – ASA Physical Status Classification System (2020)",
    "tags": [
      "classificação ASA",
      "risco cirúrgico",
      "pré-operatório",
      "anestesiologia"
    ],
    "tip": "Doença controlada sem limitação = ASA II."
  },
  {
    "id": "ipsemg2026-20",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "No pós-operatório imediato de cirurgias abdominais altas, a atelectasia é uma complicação respiratória frequente.\n\nA principal estratégia fisioterapêutica e analgésica para prevenir essa complicação, baseada na fisiopatologia da disfunção diafragmática e dor, é:",
    "options": [
      "Uso rotineiro de sonda nasogástrica para descompressão gástrica prolongada, prevenindo a elevação do diafragma, independentemente da presença de íleo.",
      "Analgesia peridural torácica ou multimodal eficaz, permitindo a deambulação precoce e exercícios respiratórios profundos, combatendo a restrição ventilatória antálgica.",
      "Manutenção do paciente em repouso absoluto no leito por 48 horas para evitar dor à movimentação, com uso de oxigênio suplementar em alto fluxo.",
      "Administração de opioides sistêmicos em altas doses para garantir sedação leve e suprimir o reflexo da tosse, evitando deiscência da ferida."
    ],
    "correctAnswer": 1,
    "explanation": "A atelectasia após cirurgia abdominal alta decorre da disfunção diafragmática e da respiração superficial por dor. A prevenção depende de boa analgesia (peridural torácica ou multimodal), que permite tossir, respirar fundo, usar incentivador e deambular cedo.",
    "commentary": "Sonda nasogástrica de rotina (A): não previne atelectasia e aumenta complicações pulmonares; deve ser seletiva.\n\nRepouso no leito (C): favorece atelectasia e trombose; o oxigênio não substitui a expansão pulmonar.\n\nOpioide em alta dose (D): deprime a respiração e suprime a tosse, favorecendo atelectasia e pneumonia.",
    "reference": "ERAS Society – Guidelines for perioperative care; Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed.",
    "tags": [
      "atelectasia",
      "pós-operatório",
      "analgesia peridural",
      "complicações pós-operatórias"
    ],
    "tip": "Contra atelectasia: tirar a dor para o paciente respirar fundo."
  },
  {
    "id": "ipsemg2026-21",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "O uso de Anti-inflamatórios Não Esteroidais (AINEs) é comum no manejo da dor aguda, mas apresenta riscos significativos em populações vulneráveis. O mecanismo de nefrotoxicidade aguda dos AINEs envolve a alteração da hemodinâmica intraglomerular. Em pacientes com volume circulante efetivo reduzido (ex: desidratação, insuficiência cardíaca, cirrose), a manutenção da filtração glomerular depende da ação vasodilatadora das prostaglandinas na arteríola aferente.\n\nCom base nesse mecanismo fisiopatológico de nefrotoxicidade aguda pelos AINEs, assinale a alternativa correta.",
    "options": [
      "Os AINEs inibem a cicloxigenase, reduzindo a síntese de prostaglandinas vasodilatadoras, o que leva à vasoconstrição da arteríola aferente e queda abrupta da taxa de filtração glomerular.",
      "Os AINEs promovem a obstrução intratubular por precipitação de cristais de ácido úrico, levando à insuficiência renal pós-renal.",
      "Os AINEs causam vasodilatação da arteríola eferente, reduzindo a pressão intraglomerular, de forma análoga aos inibidores da ECA.",
      "Os AINEs induzem necrose tubular aguda direta por toxicidade celular ao epitélio tubular proximal, independentemente do fluxo sanguíneo renal."
    ],
    "correctAnswer": 0,
    "explanation": "Com volume circulante efetivo reduzido, a filtração glomerular depende das prostaglandinas que dilatam a arteríola aferente. Os AINEs inibem a cicloxigenase, reduzem essas prostaglandinas, causam vasoconstrição aferente e queda abrupta da TFG (lesão renal aguda hemodinâmica, pré-renal).",
    "commentary": "Cristais de ácido úrico (B): não é o mecanismo dos AINEs; a nefropatia por urato ocorre na lise tumoral.\n\nDilatação eferente (C): é o efeito dos IECA/BRA (via angiotensina II), não dos AINEs; os AINEs atuam na aferente.\n\nNecrose tubular direta (D): os AINEs causam principalmente lesão hemodinâmica e, mais raramente, nefrite intersticial; não são tóxicos tubulares diretos como aminoglicosídeos.",
    "reference": "Brenner & Rector – The Kidney, 11ª ed.; KDIGO – Clinical Practice Guideline for Acute Kidney Injury (2012)",
    "tags": [
      "AINE",
      "lesão renal aguda",
      "nefrotoxicidade",
      "nefrologia"
    ],
    "tip": "AINE fecha a aferente; IECA/BRA abre a eferente."
  },
  {
    "id": "ipsemg2026-22",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Clínica Médica",
    "text": "A monitorização da perfusão tecidual e a avaliação da resposta à ressuscitação no choque circulatório vão além da normalização da pressão arterial. O lactato sérico é um biomarcador tradicional, mas a Saturação Venosa Central de Oxigênio (SvcO2), coletada através de um cateter venoso central na veia cava superior, oferece informações dinâmicas sobre o balanço entre oferta e consumo de oxigênio global. Em um paciente em choque séptico, a interpretação de uma SvcO2 baixa (< 70%) após a estabilização da pressão arterial média e da saturação arterial de oxigênio indica uma alteração hemodinâmica persistente.\n\nÀ luz da interpretação da saturação venosa central de oxigênio (SvcO2) no contexto do choque séptico, assinale a alternativa correta.",
    "options": [
      "A SvcO2 baixa indica que, apesar da pressão arterial normal, o débito cardíaco é insuficiente para a demanda metabólica tecidual ou a hemoglobina está baixa, resultando em extração excessiva de oxigênio pelos tecidos.",
      "A SvcO2 baixa indica que há um shunt arteriovenoso periférico ou disfunção mitocondrial impedindo a captação de oxigênio, situação em que o sangue retorna ao coração com alto teor de oxigênio.",
      "A SvcO2 baixa é um sinal de que a microcirculação está intacta e os tecidos estão extraindo oxigênio de forma eficiente, sendo um marcador de bom prognóstico na fase inicial do choque.",
      "A SvcO2 baixa sugere intoxicação por cianeto ou monóxido de carbono, que impedem a dissociação do oxigênio da hemoglobina nos tecidos periféricos."
    ],
    "correctAnswer": 0,
    "explanation": "A SvcO₂ reflete o balanço entre oferta e consumo de O₂. Valor baixo (< 70%) após corrigir PAM e SatO₂ indica que a oferta é insuficiente: débito cardíaco baixo ou hemoglobina baixa, com extração tecidual aumentada. Pode orientar inotrópico ou transfusão.",
    "commentary": "Shunt ou disfunção mitocondrial (B): nesses casos o sangue volta com muito O₂ e a SvcO₂ fica alta, não baixa.\n\nBom prognóstico (C): SvcO₂ baixa indica oferta inadequada, de pior prognóstico.\n\nCianeto ou monóxido de carbono (D): o cianeto bloqueia o uso de O₂ e eleva a SvcO₂.",
    "reference": "Surviving Sepsis Campaign – International Guidelines (2021); Rivers et al., NEJM 2001",
    "tags": [
      "choque séptico",
      "saturação venosa central",
      "sepse",
      "medicina intensiva"
    ],
    "tip": "SvcO₂ baixa = oferta de O₂ insuficiente (DC ou Hb)."
  },
  {
    "id": "ipsemg2026-23",
    "topography": "8",
    "topic": "Distúrbios do cálcio",
    "module": "Clínica Médica",
    "text": "A hipercalcemia severa (Cálcio > 14 mg/dL) é uma emergência metabólica que pode causar coma e arritmias. Ocorre frequentemente em neoplasias. O tratamento agudo visa reduzir a calcemia rapidamente e promover a excreção renal.\n\nQual é a sequência terapêutica inicial recomendada?",
    "options": [
      "Hidratação vigorosa com solução salina isotônica (0,9%) para restaurar o volume e promover a calciurese, seguida de diurético de alça (furosemida) apenas após a correção da hipovolemia; associar bifosfonado IV (ex: pamidronato ou zoledronato) para controle sustentado.",
      "Uso de quelantes de cálcio intravenosos (EDTA), que normalizam o nível sérico em minutos.",
      "Hemodiálise de emergência como primeira e única medida, pois a resposta aos fluidos e medicamentos é muito lenta (dias).",
      "Administração imediata de diuréticos de alça em altas doses sem hidratação prévia, para forçar a excreção de cálcio e evitar sobrecarga pulmonar."
    ],
    "correctAnswer": 0,
    "explanation": "Hipercalcemia grave: primeiro hidratação vigorosa com soro fisiológico (o doente está desidratado pela poliúria e o volume aumenta a calciurese); diurético de alça só depois de corrigir a volemia (e se houver sobrecarga); bifosfonato IV (zoledronato ou pamidronato) para controle sustentado, com efeito em 2–4 dias. Calcitonina pode ser usada na fase inicial, e diálise em casos refratários ou com insuficiência renal.",
    "commentary": "EDTA (B): quelante de uso abandonado pela toxicidade; não é tratamento recomendado.\n\nHemodiálise como única medida (C): reservada a insuficiência renal ou cardíaca que impeça hidratação, ou a casos refratários.\n\nDiurético sem hidratação (D): agrava a hipovolemia e reduz a excreção de cálcio.",
    "reference": "UpToDate – Treatment of hypercalcemia; Endocrine Society – Hypercalcemia of malignancy guideline (2023)",
    "tags": [
      "hipercalcemia",
      "hipercalcemia da malignidade",
      "emergências metabólicas",
      "bifosfonato"
    ],
    "tip": "Hipercalcemia: soro primeiro, furosemida depois, bifosfonato para sustentar."
  },
  {
    "id": "ipsemg2026-24",
    "topography": "13",
    "topic": "Dependência química",
    "module": "Clínica Médica",
    "text": "A Encefalopatia de Wernicke é uma emergência neurológica causada pela deficiência de tiamina (Vitamina B1), comum em alcoólatras. A administração de glicose intravenosa em pacientes desnutridos e alcoolistas requer um cuidado específico para evitar a precipitação iatrogênica desta encefalopatia.\n\nSobre os cuidados na administração de glicose em pacientes desnutridos e alcoolistas, assinale a alternativa correta.",
    "options": [
      "O magnésio deve ser administrado antes da tiamina, pois a tiamina é tóxica na ausência de magnésio.",
      "A tiamina (Vitamina B1) deve ser administrada por via parenteral (intravenosa ou intramuscular) antes, ou concomitantemente, à administração de glicose, pois a glicose consome os estoques restantes de tiamina como cofator enzimático, agravando a lesão neuronal.",
      "A tiamina só é necessária se o paciente apresentar a tríade completa de Wernicke (confusão, ataxia e oftalmoplegia) no momento da admissão.",
      "A glicose deve ser administrada primeiro para corrigir a hipoglicemia, que é mais letal, e a tiamina pode ser dada dias depois, por via oral."
    ],
    "correctAnswer": 1,
    "explanation": "Em etilistas e desnutridos, a glicose aumenta o consumo de tiamina (cofator da piruvato-desidrogenase e da transcetolase) e pode precipitar ou agravar a encefalopatia de Wernicke. Por isso se dá tiamina parenteral antes ou junto com a glicose — mas nunca se atrasa a glicose de um paciente hipoglicêmico.",
    "commentary": "Magnésio antes (A): o magnésio é cofator da tiamina e a hipomagnesemia deve ser corrigida, mas a tiamina não é tóxica sem ele, e não há essa ordem obrigatória.\n\nSó com a tríade completa (C): a tríade clássica aparece em minoria dos casos; basta o risco (etilismo, desnutrição, vômitos prolongados) para indicar tiamina.\n\nGlicose primeiro e tiamina oral dias depois (D): a hipoglicemia deve ser corrigida sem demora, mas a tiamina vai junto e por via parenteral — a absorção oral no etilista é ruim.",
    "reference": "EFNS – Guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy (2010)",
    "tags": [
      "encefalopatia de Wernicke",
      "tiamina",
      "alcoolismo",
      "neurologia"
    ],
    "tip": "Etilista: tiamina antes ou junto da glicose."
  },
  {
    "id": "ipsemg2026-25",
    "topography": "4.1",
    "topic": "Distúrbios hidroeletrolíticos",
    "module": "Clínica Médica",
    "text": "A hipercalemia grave (K+ > 6,5 mEq/L ou com alterações no ECG) é uma emergência frequente em pacientes anúricos em diálise. O tratamento definitivo é a hemodiálise, mas medidas temporárias de desvio (shift) e estabilização de membrana são necessárias enquanto se prepara a diálise.\n\nQual medida é prioritária se houver alterações eletrocardiográficas (ondas T apiculadas, alargamento de QRS) e qual seu objetivo?",
    "options": [
      "Administração de solução polarizante (Insulina regular + Glicose); o objetivo é a excreção renal de potássio.",
      "Nebulização com beta-2 agonista (Salbutamol) em alta dose; o objetivo é estabilizar a membrana cardíaca.",
      "Administração de Gluconato de Cálcio ou Cloreto de Cálcio intravenoso; o objetivo é estabilizar a membrana dos cardiomiócitos, antagonizando o efeito do potássio, sem reduzir a concentração sérica de potássio.",
      "Administração de Resinas de troca iônica (Poliestirenossulfonato de cálcio); o objetivo é a ação imediata (minutos) na redução do potássio sérico."
    ],
    "correctAnswer": 2,
    "explanation": "Com hiperpotassemia e alteração no ECG, a primeira medida é cálcio IV (gluconato a 10% ou cloreto): age em minutos estabilizando a membrana do cardiomiócito (antagoniza o efeito do potássio no limiar de excitabilidade), mas não reduz o potássio sérico. Em seguida vêm as medidas de deslocamento para o intracelular (insulina + glicose, β2-agonista) e de remoção (diálise, resinas, diuréticos).",
    "commentary": "Insulina + glicose (A): desloca o potássio para dentro da célula; não aumenta sua excreção renal.\n\nSalbutamol (B): também desloca o potássio para o intracelular; não estabiliza a membrana.\n\nResinas de troca (D): agem em horas, não em minutos; servem para remover potássio de forma lenta.",
    "reference": "KDIGO – Potassium management (Controversies Conference, 2020); UK Kidney Association – Treatment of acute hyperkalaemia in adults (2023)",
    "tags": [
      "hiperpotassemia",
      "gluconato de cálcio",
      "distúrbios hidroeletrolíticos",
      "emergência"
    ],
    "tip": "ECG alterado: cálcio primeiro — protege o coração, não baixa o K⁺."
  },
  {
    "id": "ipsemg2026-26",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Clínica Médica",
    "text": "A utilização de vasopressores é fundamental no manejo do choque séptico refratário à reposição volêmica adequada. A escolha do agente vasoativo inicial e das terapias de resgate baseia-se na fisiopatologia da vasodilatação e na necessidade de manter a perfusão tecidual. A Norepinefrina é recomendada como vasopressor de primeira linha. Em situações de choque refratário, onde doses crescentes de norepinefrina são necessárias para manter a Pressão Arterial Média (PAM) alvo, a adição de um segundo agente com mecanismo de ação distinto é indicada para poupar catecolaminas e restaurar o tônus vascular.\n\nConsiderando as recomendações atuais para o uso de vasopressores no choque séptico refratário, assinale a alternativa correta.",
    "options": [
      "A Dopamina, em doses dopaminérgicas, deve ser associada imediatamente para garantir a perfusão renal e esplâncnica, independentemente do efeito na pressão arterial sistêmica.",
      "A Epinefrina deve substituir a norepinefrina como primeira escolha em todos os pacientes com taquicardia, devido ao seu potente efeito inotrópico e vasoconstritor balanceado.",
      "A Fenilefrina é o agente de segunda linha preferencial devido ao seu efeito alfa-adrenérgico puro, que aumenta a resistência vascular sem causar taquicardia ou arritmias.",
      "A Vasopressina, em dose fixa de até 0,03 U/min, é o agente de segunda linha recomendado para ser associado à norepinefrina, visando aumentar a pressão arterial e permitir a redução da dose de catecolaminas."
    ],
    "correctAnswer": 3,
    "explanation": "No choque séptico, a noradrenalina é o vasopressor de primeira linha. Quando são necessárias doses crescentes (≈ 0,25–0,5 µg/kg/min), a Surviving Sepsis Campaign sugere associar vasopressina (até 0,03 U/min), que age em receptores V1, eleva a PAM e permite reduzir a catecolamina.",
    "commentary": "Dopamina em dose dopaminérgica (A): a 'dose renal' não protege o rim e a dopamina causa mais arritmia; não é recomendada.\n\nAdrenalina como primeira escolha (B): é opção de terceira linha (quando PAM segue baixa apesar de noradrenalina + vasopressina); não substitui a noradrenalina.\n\nFenilefrina (C): não é recomendada como segunda linha; pode reduzir o débito cardíaco.",
    "reference": "Surviving Sepsis Campaign – International Guidelines for Management of Sepsis and Septic Shock (2021)",
    "tags": [
      "choque séptico",
      "vasopressina",
      "noradrenalina",
      "sepse",
      "medicina intensiva"
    ],
    "tip": "Sepse: nora primeiro; vasopressina 0,03 U/min como segunda droga."
  },
  {
    "id": "ipsemg2026-27",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "A Síndrome Hemolítico-Urêmica (SHU) típica é uma complicação grave de infecções gastrointestinais, caracterizada pela tríade de anemia hemolítica microangiopática, trombocitopenia e lesão renal aguda. O agente etiológico bacteriano mais frequentemente associado a esta síndrome, especialmente em crianças e surtos alimentares, é um sorotipo específico de Escherichia coli produtor de toxina Shiga (STEC).\n\nConsiderando a etiologia e a fisiopatologia da síndrome hemolítico-urêmica típica, assinale a alternativa correta.",
    "options": [
      "Escherichia coli Enterotoxigênica (ETEC), a principal causa da diarreia do viajante, que produz toxinas termoestáveis e termolábeis que ativam a adenilato ciclase.",
      "Escherichia coli Entero-hemorrágica (EHEC), sorotipo O157:H7, que causa colite hemorrágica prévia à síndrome e libera verotoxinas (Shiga-like) que lesam o endotélio glomerular.",
      "Escherichia coli Enteroinvasiva (EIEC), que mimetiza a infecção por Shigella invadindo a mucosa colônica, mas raramente causa hemólise sistêmica.",
      "Escherichia coli Enteropatogênica (EPEC), que causa diarreia em lactentes por adesão e destruição das microvilosidades, sem produção de toxinas sistêmicas."
    ],
    "correctAnswer": 1,
    "explanation": "A SHU típica (pós-diarreica) é causada sobretudo por E. coli entero-hemorrágica (EHEC/STEC), especialmente O157:H7. Depois de uma colite hemorrágica, a toxina Shiga (verotoxina) lesa o endotélio glomerular e causa a tríade anemia hemolítica microangiopática, plaquetopenia e lesão renal aguda.",
    "commentary": "ETEC (A): causa diarreia aquosa do viajante por toxinas termolábil e termoestável, sem SHU.\n\nEIEC (C): invade a mucosa como a Shigella (disenteria), mas não está ligada à SHU.\n\nEPEC (D): diarreia em lactentes por lesão de adesão e apagamento das microvilosidades, sem toxina Shiga.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde (2023); Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "síndrome hemolítico-urêmica",
      "toxina Shiga",
      "infectologia",
      "nefrologia"
    ],
    "tip": "SHU típica = EHEC O157:H7 após diarreia com sangue."
  },
  {
    "id": "ipsemg2026-28",
    "topography": "4.1",
    "topic": "Nefrolitíase",
    "module": "Clínica Médica",
    "text": "Os cálculos de ácido úrico representam cerca de 5-10% das nefrolitíases e possuem características físico-químicas únicas que permitem uma abordagem terapêutica específica (dissolução medicamentosa) em alguns casos.\n\nQuais são as características clássicas (imagem e pH urinário) e o tratamento clínico para dissolução desses cálculos?",
    "options": [
      "São radiopacos, formam-se independentemente do pH e não são passíveis de dissolução, exigindo sempre litotripsia ou cirurgia.",
      "São radiotransparentes, formam-se em pH alcalino e o tratamento exige o uso de alopurinol isolado, sem alteração do pH urinário.",
      "São radiotransparentes ao RX simples (invisíveis), formam-se em pH urinário persistentemente ácido (< 5,5) e podem ser dissolvidos com a alcalinização da urina (citrato de potássio ou bicarbonato) e hidratação.",
      "São radiopacos (visíveis ao RX), formam-se em pH alcalino (> 7,0) causado por bactérias produtoras de urease e requerem antibióticos e acidificação da urina."
    ],
    "correctAnswer": 2,
    "explanation": "Os cálculos de ácido úrico são radiotransparentes na radiografia simples (aparecem na TC), formam-se em urina persistentemente ácida (pH < 5,5) e são os únicos que podem ser dissolvidos clinicamente: alcalinizar a urina (citrato de potássio ou bicarbonato, alvo de pH 6,5–7) e aumentar a ingesta hídrica; alopurinol se houver hiperuricosúria.",
    "commentary": "Radiopacos e sem dissolução (A): o ácido úrico é radiotransparente e dissolve com alcalinização.\n\npH alcalino e alopurinol isolado (B): formam-se em pH ácido, e o pilar do tratamento é a alcalinização.\n\nRadiopacos, urease e acidificação (D): descreve os cálculos de estruvita (fosfato amoníaco-magnesiano), de infecção.",
    "reference": "EAU Guidelines on Urolithiasis (2024); Smith & Tanagho – Urologia Geral, 19ª ed.",
    "tags": [
      "nefrolitíase",
      "cálculo de ácido úrico",
      "citrato de potássio",
      "nefrologia",
      "urologia"
    ],
    "tip": "Ácido úrico: radiotransparente, urina ácida, dissolve com citrato."
  },
  {
    "id": "ipsemg2026-29",
    "topography": "14",
    "topic": "Intoxicações",
    "module": "Clínica Médica",
    "text": "A intoxicação por organofosforados (inibidores da colinesterase) gera uma síndrome colinérgica aguda. Os sinais clínicos dividem-se em efeitos muscarínicos e nicotínicos. Sobre o reconhecimento e tratamento, analise as afirmativas.\n\nI. Os sinais muscarínicos incluem miose, bradicardia, broncorreia, sialorreia, lacrimejamento, vômitos e diarreia (síndrome \"úmida\").\nII. Os sinais nicotínicos resultam da estimulação da placa motora e gânglios simpáticos, manifestando-se como fasciculações musculares, fraqueza, taquicardia e hipertensão (que podem mascarar a bradicardia muscarínica).\nIII. A atropina é o antídoto para os efeitos muscarínicos e nicotínicos, revertendo tanto a broncorreia quanto a fraqueza muscular e as fasciculações.\n\nEstá correto o que se afirma em:",
    "options": [
      "I e II, apenas.",
      "II e III, apenas.",
      "I e III, apenas.",
      "I, II e III."
    ],
    "correctAnswer": 0,
    "explanation": "I correta: os efeitos muscarínicos formam a síndrome 'úmida' (miose, bradicardia, broncorreia, sialorreia, lacrimejamento, vômitos, diarreia, micção). II correta: os nicotínicos (placa motora e gânglios) dão fasciculações, fraqueza, paralisia, taquicardia e hipertensão. III falsa: a atropina bloqueia só os receptores muscarínicos; não reverte fraqueza nem fasciculações — para isso usa-se a pralidoxima (reativador da colinesterase), idealmente precoce.",
    "commentary": "II e III (B), I e III (C) e I, II e III (D): todas incluem a III, que é falsa — a atropina não age sobre os receptores nicotínicos da placa motora.",
    "reference": "Ministério da Saúde – Diretrizes Brasileiras para Diagnóstico e Tratamento de Intoxicação por Agrotóxicos (2018)",
    "tags": [
      "intoxicação por organofosforados",
      "síndrome colinérgica",
      "atropina",
      "toxicologia"
    ],
    "tip": "Atropina seca a síndrome muscarínica; fraqueza muscular é com a pralidoxima."
  },
  {
    "id": "ipsemg2026-30",
    "topography": "3.3",
    "topic": "Colecistite aguda",
    "module": "Clínica Médica",
    "text": "A Colecistite Aguda Aitiásica (sem cálculos) é uma forma grave de inflamação da vesícula biliar que ocorre em pacientes críticos.\n\nSobre os fatores de risco e apresentação clínica, assinale a alternativa correta.",
    "options": [
      "Ocorre tipicamente em pacientes internados em UTI, vítimas de trauma grave, queimaduras extensas, nutrição parenteral total prolongada ou sepse, sendo o diagnóstico difícil devido ao rebaixamento de consciência, devendo-se suspeitar em casos de febre ou sepse de origem obscura.",
      "É mais comum em mulheres jovens, obesas e férteis (4 Fs), apresentando-se com dor biliar típica e icterícia flutuante.",
      "O tratamento de escolha é sempre conservador com antibióticos, pois o risco cirúrgico nesses pacientes é proibitivo e a doença é autolimitada.",
      "A etiologia principal é a infecção viral por Hepatite A, e o quadro clínico é indistinguível da hepatite viral aguda, com elevação maciça de transaminases."
    ],
    "correctAnswer": 0,
    "explanation": "A colecistite alitiásica ocorre em pacientes graves: UTI, grandes traumas, queimados, pós-operatório de grande porte, nutrição parenteral prolongada, sepse, ventilação mecânica. A estase biliar e a isquemia da parede levam à inflamação, com alto risco de gangrena e perfuração. O diagnóstico é difícil (paciente sedado ou confuso) e deve ser suspeitado diante de febre ou sepse sem foco.",
    "commentary": "4 Fs (B): é o perfil da colelitíase (forty, female, fertile, fat), não da forma alitiásica.\n\nSempre conservador (C): o tratamento é antibiótico mais drenagem da vesícula (colecistostomia percutânea) ou colecistectomia; não é autolimitada.\n\nHepatite A (D): pode raramente causar colecistite alitiásica, mas não é a etiologia principal.",
    "reference": "Tokyo Guidelines 2018 (TG18); Townsend et al. – Sabiston Tratado de Cirurgia, 21ª ed.",
    "tags": [
      "colecistite alitiásica",
      "medicina intensiva",
      "vias biliares"
    ],
    "tip": "Doente grave de UTI com febre sem foco: pensar em colecistite alitiásica."
  },
  {
    "id": "ipsemg2026-31",
    "topography": "14",
    "topic": "Intoxicações",
    "module": "Clínica Médica",
    "text": "A intoxicação por salicilatos (aspirina) provoca um distúrbio do equilíbrio ácido-base complexo e característico, que evolui com o tempo. Em um adulto com intoxicação moderada a grave, a gasometria arterial tipicamente revela um distúrbio misto.\n\nQual é esse padrão gasométrico clássico?",
    "options": [
      "Acidose Respiratória pura, devido à depressão do centro respiratório e hipoventilação alveolar.",
      "Alcalose Metabólica pura, devido aos vômitos incoercíveis induzidos pela irritação gástrica.",
      "Acidose Metabólica com Ânion Gap normal (hiperclorêmica), devido à perda renal de bicarbonato.",
      "Alcalose Respiratória primária (por estimulação direta do centro respiratório) associada a uma Acidose Metabólica com Ânion Gap elevado (pelo acúmulo de ácido salicílico, lático e cetoácidos)."
    ],
    "correctAnswer": 3,
    "explanation": "O salicilato estimula diretamente o centro respiratório (alcalose respiratória precoce) e desacopla a fosforilação oxidativa, acumulando ácido salicílico, lactato e cetoácidos (acidose metabólica com ânion gap elevado). O adulto intoxicado costuma ter o distúrbio misto.",
    "commentary": "Acidose respiratória pura (A): surge só em fase terminal ou com depressores associados; o típico é hiperventilação.\n\nAlcalose metabólica (B): vômitos podem contribuir, mas não definem o padrão clássico.\n\nAcidose com ânion gap normal (C): a acidose do salicilato acumula ânions não medidos — o gap é elevado.",
    "reference": "Goldfrank's Toxicologic Emergencies, 11ª ed.",
    "tags": [
      "intoxicação por salicilato",
      "distúrbios acidobásicos",
      "ânion gap",
      "toxicologia"
    ],
    "tip": "AAS: alcalose respiratória + acidose metabólica de gap alto."
  },
  {
    "id": "ipsemg2026-32",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Clínica Médica",
    "text": "A Hemorragia Digestiva Baixa (HDB) em idosos tem etiologias distintas. A Doença Diverticular dos Cólons e a Angiodysplasia são as causas mais comuns.\n\nSobre as características clínicas do sangramento diverticular na hemorragia digestiva baixa em idosos, assinale a alternativa correta.",
    "options": [
      "O sangramento diverticular apresenta-se como melena crônica ou sangue oculto nas fezes, associado a dor abdominal em cólica no quadrante inferior esquerdo e febre, mimetizando diverticulite.",
      "O sangramento é sempre precedido por constipação crônica e fezes em fita, e o sangue encontra-se misturado às fezes, indicando origem tumoral.",
      "O sangramento diverticular é tipicamente indolor, de grande volume (hematoquezia volumosa), de início abrupto e autolimitado na maioria dos casos (cessa espontaneamente em 70-80%), originando-se frequentemente do cólon direito apesar da maior prevalência de divertículos no cólon esquerdo.",
      "O sangramento diverticular é caracterizado por episódios recorrentes de pequena monta (\"spotting\"), associados a tenesmo e urgência evacuatória, semelhantes à retocolite ulcerativa."
    ],
    "correctAnswer": 2,
    "explanation": "O sangramento diverticular é tipicamente indolor, súbito e volumoso (hematoquezia), cessando espontaneamente na maioria (≈ 75–80%). Apesar de os divertículos serem mais numerosos no cólon esquerdo, o sangramento vem com frequência do cólon direito (colo mais largo, parede mais fina e vasos retos mais expostos).",
    "commentary": "Melena e dor com febre (A): dor e febre sugerem diverticulite, que raramente sangra; o sangramento diverticular é indolor e vivo.\n\nFezes em fita e sangue misturado (B): sugere neoplasia.\n\nSpotting com tenesmo (D): descreve doença inflamatória/retite.",
    "reference": "ACG Clinical Guideline: Management of patients with acute lower gastrointestinal bleeding (2023)",
    "tags": [
      "hemorragia digestiva baixa",
      "doença diverticular",
      "gastroenterologia"
    ],
    "tip": "Diverticular: idoso, sangue vivo volumoso, sem dor, para sozinho."
  },
  {
    "id": "ipsemg2026-33",
    "topography": "3.2",
    "topic": "Insuficiência hepática aguda",
    "module": "Clínica Médica",
    "text": "A Insuficiência Hepática Aguda (Hepatite Fulminante) é uma síndrome de rápida deterioração da função hepática. O reconhecimento precoce e a transferência para um centro de transplante são vitais. Os Critérios do King's College são amplamente utilizados para indicar o transplante hepático de emergência.\n\nPara casos de insuficiência hepática aguda de etiologia NÃO associada ao paracetamol (ex: viral, autoimune, drogas idiossincráticas), o critério que indica transplante imediato, independentemente do grau de encefalopatia, é:",
    "options": [
      "Bilirrubina total > 10 mg/dL, independentemente do INR ou da idade.",
      "Tempo de Protrombina (TP) > 100 segundos (ou INR > 6,5), isoladamente.",
      "Presença de Encefalopatia Hepática grau III ou IV, mesmo com INR < 1,5.",
      "Nível de lactato arterial > 2 mmol/L na admissão, sem necessidade de outros critérios."
    ],
    "correctAnswer": 1,
    "explanation": "Pelos critérios do King's College para insuficiência hepática aguda não relacionada ao paracetamol, TP > 100 s (INR > 6,5) isolado indica transplante, qualquer que seja o grau de encefalopatia. Alternativamente, 3 de 5 critérios: idade < 10 ou > 40 anos; etiologia desfavorável (hepatite não A/não B, droga idiossincrática); icterícia > 7 dias antes da encefalopatia; bilirrubina > 17,5 mg/dL; INR > 3,5.",
    "commentary": "Bilirrubina > 10 mg/dL (A): o critério é > 17,5 mg/dL e é um dos critérios menores, não isolado.\n\nEncefalopatia grau III/IV com INR < 1,5 (C): não é critério; a encefalopatia entra nos critérios do paracetamol junto com INR > 6,5 e creatinina > 3,4.\n\nLactato > 2 (D): o lactato (> 3,5 ou > 3,0 após volume) é critério modificado para paracetamol, não para outras etiologias.",
    "reference": "O'Grady et al. – Gastroenterology 1989 (critérios do King's College); EASL – Clinical Practice Guidelines on acute liver failure (2017)",
    "tags": [
      "insuficiência hepática aguda",
      "critérios do King's College",
      "transplante hepático",
      "hepatologia"
    ],
    "tip": "Não paracetamol: INR > 6,5 sozinho = transplante."
  },
  {
    "id": "ipsemg2026-34",
    "topography": "13",
    "topic": "Risco de suicídio",
    "module": "Clínica Médica",
    "text": "A avaliação médica (\"medical clearance\") de um paciente que chega ao pronto-socorro após tentativa de suicídio ou com ideação suicida é fundamental antes do encaminhamento para a psiquiatria. O objetivo é identificar causas orgânicas, intoxicações ou traumas ocultos.\n\nQual das seguintes situações exige estabilização clínica prioritária e impede a transferência imediata para a unidade psiquiátrica?",
    "options": [
      "Paciente sonolento, com miose puntiforme e frequência respiratória de 8 irpm após ingestão de substância desconhecida (suspeita de intoxicação opioide).",
      "Paciente com história de ingestão de 5 comprimidos de diazepam há 1 hora, mas que se encontra alerta, orientado e com sinais vitais normais.",
      "Paciente choroso, verbalizando arrependimento, com sinais vitais estáveis e exame físico normal.",
      "Paciente com cortes superficiais nos antebraços, sem sangramento ativo, suturados na admissão."
    ],
    "correctAnswer": 0,
    "explanation": "Sonolência, miose puntiforme e frequência respiratória de 8 irpm configuram toxíndrome opioide com depressão respiratória — risco imediato de vida. Exige suporte ventilatório e naloxona antes de qualquer transferência psiquiátrica.",
    "commentary": "Diazepam alerta (B): ingestão pequena, paciente alerta e estável; pode ser observado, mas não exige estabilização prioritária.\n\nChoroso, estável (C): não há instabilidade clínica; precisa de avaliação psiquiátrica.\n\nCortes superficiais já suturados (D): lesões tratadas, sem instabilidade.",
    "reference": "ABP – Suicídio: informando para prevenir (2014); Goldfrank's Toxicologic Emergencies, 11ª ed.",
    "tags": [
      "tentativa de suicídio",
      "intoxicação por opioide",
      "naloxona",
      "emergência",
      "psiquiatria"
    ],
    "tip": "Miose + bradipneia + sonolência = opioide: naloxona e via aérea."
  },
  {
    "id": "ipsemg2026-35",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "A Nefropatia Induzida por Contraste (NIC) é uma causa iatrogênica comum de Lesão Renal Aguda em ambiente hospitalar. A prevenção é a estratégia mais eficaz.\n\nDentre as medidas preventivas listadas, qual possui a evidência mais robusta e é universalmente recomendada para pacientes de risco (ex: DRC prévia, diabéticos) que serão submetidos a exames contrastados?",
    "options": [
      "Expansão volêmica intravenosa com solução salina isotônica (0,9%) ou bicarbonato de sódio antes e após o procedimento, para garantir alto fluxo tubular e diluição do contraste.",
      "Administração de N-acetilcisteína (NAC) oral em altas doses, pois sua eficácia antioxidante é superior à hidratação isolada.",
      "Suspensão de estatinas e inibidores da ECA 48 horas antes do exame, pois estas drogas aumentam diretamente a toxicidade do contraste.",
      "Uso de diuréticos de alça (furosemida) durante o exame para forçar a diurese e \"lavar\" o contraste do túbulo renal."
    ],
    "correctAnswer": 0,
    "explanation": "A medida com melhor evidência na prevenção da nefropatia por contraste é a expansão volêmica com solução isotônica (soro fisiológico ou bicarbonato) antes e após o exame em pacientes de risco (TFG < 30, ou < 45 em uso intra-arterial), além de usar a menor dose de contraste de baixa ou iso-osmolaridade.",
    "commentary": "N-acetilcisteína (B): estudos grandes (PRESERVE) não mostraram benefício; não é superior à hidratação.\n\nSuspender estatina e IECA (C): não há evidência de que essas drogas aumentem a toxicidade do contraste.\n\nFurosemida (D): aumenta o risco de lesão renal por reduzir o volume.",
    "reference": "KDIGO – AKI Guideline (2012); ACR Manual on Contrast Media (2023)",
    "tags": [
      "nefropatia por contraste",
      "lesão renal aguda",
      "nefrologia"
    ],
    "tip": "Prevenção de nefropatia por contraste = hidratação isotônica."
  },
  {
    "id": "ipsemg2026-36",
    "topography": "12",
    "topic": "Delirium",
    "module": "Clínica Médica",
    "text": "O Delirium (estado confusional agudo) em idosos é frequentemente multifatorial e precipitado por medicamentos.\n\nDentre as classes farmacológicas abaixo, qual apresenta o maior potencial deliriogênico (risco de causar delirium) devido à sua ação nos neurotransmissores envolvidos na cognição e atenção, devendo ser evitada ou suspensa em pacientes de risco?",
    "options": [
      "Estatinas (ex: sinvastatina), devido à lesão muscular e inflamação.",
      "Anticolinérgicos (ex: difenidramina, tricíclicos, oxibutinina), pois o bloqueio da acetilcolina é um mecanismo central na fisiopatologia do delirium.",
      "Inibidores da bomba de prótons (ex: omeprazol), devido à hipocloridria.",
      "Betabloqueadores (ex: atenolol), pois reduzem o débito cardíaco cerebral."
    ],
    "correctAnswer": 1,
    "explanation": "Os anticolinérgicos (difenidramina, tricíclicos, oxibutinina, prometazina) são os fármacos mais deliriogênicos: a deficiência colinérgica central é um dos mecanismos centrais do delirium. Devem ser evitados em idosos (Critérios de Beers).",
    "commentary": "Estatinas (A): não estão entre as drogas classicamente deliriogênicas.\n\nInibidores da bomba de prótons (C): podem ter efeitos adversos a longo prazo, mas não são causa importante de delirium.\n\nBetabloqueadores (D): não reduzem significativamente a perfusão cerebral; o risco é baixo comparado aos anticolinérgicos.",
    "reference": "American Geriatrics Society – Beers Criteria (2023)",
    "tags": [
      "delirium",
      "anticolinérgicos",
      "geriatria",
      "critérios de Beers"
    ],
    "tip": "Idoso confuso: procure o anticolinérgico na prescrição."
  },
  {
    "id": "ipsemg2026-37",
    "topography": "2.2",
    "topic": "Endocardite infecciosa",
    "module": "Clínica Médica",
    "text": "A indicação cirúrgica na fase ativa da Endocardite Infecciosa (EI) é necessária em uma parcela significativa dos pacientes para reduzir a mortalidade. As diretrizes estabelecem critérios precisos para a intervenção cirúrgica de urgência (dentro de dias) ou emergência (dentro de 24 horas). Uma das indicações classe I para cirurgia precoce na EI de valva nativa esquerda está relacionada à evolução hemodinâmica e às complicações locais da infecção.\n\nCom base nas diretrizes atuais sobre endocardite infecciosa, assinale a alternativa correta.",
    "options": [
      "Presença de vegetação móvel maior que 5 mm na valva mitral, independentemente da ocorrência de eventos embólicos prévios ou disfunção valvar.",
      "Insuficiência cardíaca aguda refratária ao tratamento clínico, causada por regurgitação valvar grave, perfuração de folheto ou obstrução valvar pela vegetação.",
      "Persistência da febre por mais de 48 horas após o início da antibioticoterapia adequada, sem outros sinais de complicação local ou sistêmica.",
      "Isolamento de Streptococcus viridans sensível à penicilina em hemoculturas, devido à dificuldade de erradicação deste patógeno com antibióticos isolados."
    ],
    "correctAnswer": 1,
    "explanation": "A principal indicação de cirurgia na endocardite de valva nativa esquerda é a insuficiência cardíaca causada por regurgitação grave, perfuração, fístula ou obstrução valvar — emergencial (< 24 h) se edema pulmonar refratário ou choque. Outras indicações: infecção não controlada (abscesso, germe resistente, hemoculturas persistentes) e prevenção de embolia.",
    "commentary": "Vegetação > 5 mm (A): o limiar de risco embólico é > 10 mm (com embolia prévia) ou ≥ 30 mm isolada; 5 mm sem evento não indica cirurgia.\n\nFebre por 48 h (C): a febre pode persistir alguns dias com tratamento adequado; persistência de hemoculturas positivas após 7 dias é que indica cirurgia.\n\nStreptococcus viridans (D): é germe sensível e de bom prognóstico; indicação microbiológica é para fungos ou multirresistentes.",
    "reference": "ESC – Guidelines for the management of endocarditis (2023)",
    "tags": [
      "endocardite infecciosa",
      "insuficiência cardíaca",
      "cirurgia cardíaca",
      "cardiologia"
    ],
    "tip": "Endocardite + IC por lesão valvar = cirurgia."
  },
  {
    "id": "ipsemg2026-38",
    "topography": "3.2",
    "topic": "Encefalopatia hepática",
    "module": "Clínica Médica",
    "text": "A Encefalopatia Hepática (EH) é uma complicação neuropsiquiátrica da cirrose, mediada principalmente pela amônia e neurotoxinas que não são depuradas pelo fígado. A lactulose é o tratamento farmacológico de primeira linha. O mecanismo de ação principal da lactulose no tratamento da encefalopatia hepática envolve a acidificação do lúmen intestinal.\n\nCom base no mecanismo de ação da lactulose, assinale a alternativa correta.",
    "options": [
      "A lactulose atua como um antibiótico não absorvível, esterilizando a flora intestinal e impedindo a produção de amônia pelas bactérias proteolíticas.",
      "A lactulose é degradada pelas bactérias colônicas em ácidos orgânicos (ácido lático e acético), acidificando o meio intestinal e convertendo a amônia (NH3, absorvível) em amônio (NH4+, não absorvível), que é excretado nas fezes (efeito \"trapping\" ou sequestro de amônia).",
      "A lactulose estimula diretamente a síntese de ureia pelo ciclo da ornitina nos hepatócitos remanescentes, aumentando a depuração metabólica da amônia.",
      "A lactulose age no sistema nervoso central como um antagonista dos receptores GABA-benzodiazepínicos, revertendo a inibição neural causada pelas toxinas hepáticas."
    ],
    "correctAnswer": 1,
    "explanation": "A lactulose é um dissacarídeo não absorvível; no cólon, as bactérias a fermentam em ácidos orgânicos (lático, acético), que acidificam o lúmen. Em meio ácido, a amônia (NH₃) vira amônio (NH₄⁺), que não é absorvido e é eliminado nas fezes; o efeito laxativo também reduz o tempo de produção de amônia.",
    "commentary": "Antibiótico (A): a lactulose não é antibiótico; a rifaximina é que reduz a flora produtora de amônia.\n\nSíntese de ureia (C): a lactulose age no intestino, não no ciclo da ureia hepático (papel da L-ornitina L-aspartato).\n\nAntagonista GABA (D): não tem ação no sistema nervoso central; o flumazenil é que antagoniza o receptor benzodiazepínico.",
    "reference": "AASLD/EASL – Hepatic encephalopathy in chronic liver disease practice guideline (2014)",
    "tags": [
      "encefalopatia hepática",
      "lactulose",
      "cirrose",
      "hepatologia"
    ],
    "tip": "Lactulose: acidifica o cólon e prende a amônia como NH₄⁺."
  },
  {
    "id": "ipsemg2026-39",
    "topography": "2.2",
    "topic": "Pericardite",
    "module": "Clínica Médica",
    "text": "A distinção entre Pericardite Constritiva e Miocardiopatia Restritiva é um desafio diagnóstico, pois ambas cursam com insuficiência cardíaca diastólica e sinais de congestão sistêmica predominante. No entanto, a fisiopatologia subjacente difere: a constrição é um problema pericárdico, enquanto a restrição é miocárdica. Um achado hemodinâmico ou ecocardiográfico que favorece fortemente o diagnóstico de Pericardite Constritiva é a interdependência ventricular exagerada.\n\nSobre os achados que auxiliam na diferenciação entre pericardite constritiva e miocardiopatia restritiva, assinale a alternativa correta.",
    "options": [
      "Variação respiratória acentuada do fluxo transvalvar mitral e tricúspide (> 25-40%) e o movimento paradoxal do septo interventricular (septal bounce) durante a inspiração (\"sinal do rechaço septal\").",
      "Pressão sistólica da artéria pulmonar elevada (> 50 mmHg) com gradiente diastólico ventrículo direito-artéria pulmonar elevado.",
      "Níveis de Peptídeo Natriurético Cerebral (BNP) extremamente elevados (> 1000 pg/mL), indicando estiramento miocárdico intrínseco severo.",
      "Aumento da espessura da parede do ventrículo esquerdo com padrão de \"granular sparkling\" (brilho granular) no ecocardiograma, sugestivo de infiltração amiloide."
    ],
    "correctAnswer": 0,
    "explanation": "Na pericardite constritiva o pericárdio rígido fixa o volume total do coração, o que gera interdependência ventricular exagerada: na inspiração o septo desvia para o VE (septal bounce) e o fluxo mitral cai de forma acentuada (variação > 25%), com aumento do tricúspide. Também favorecem constrição o e' septal preservado ('annulus reversus') e BNP relativamente baixo.",
    "commentary": "Hipertensão pulmonar > 50 mmHg (B): favorece miocardiopatia restritiva; na constrição a PSAP costuma ser < 50 mmHg.\n\nBNP muito elevado (C): também favorece restrição; na constrição o BNP é relativamente baixo.\n\nParede espessada com brilho granular (D): sugere amiloidose, uma miocardiopatia restritiva.",
    "reference": "ESC – Guidelines for the diagnosis and management of pericardial diseases (2015); Braunwald – Tratado de Doenças Cardiovasculares, 12ª ed.",
    "tags": [
      "pericardite constritiva",
      "miocardiopatia restritiva",
      "ecocardiograma",
      "cardiologia"
    ],
    "tip": "Variação respiratória e septal bounce = constrição."
  },
  {
    "id": "ipsemg2026-40",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Clínica Médica",
    "text": "O escore BISAP (Bedside Index for Severity in Acute Pancreatitis) é uma ferramenta simples e útil para estratificação de risco precoce (nas primeiras 24h) de mortalidade na pancreatite aguda. Marque V para os critérios que compõem o escore BISAP e F para os que não compõem.\n\n( ) Ureia sérica (BUN) > 25 mg/dL.\n( ) Alteração do estado mental (Glasgow < 15).\n( ) Síndrome da Resposta Inflamatória Sistêmica (SIRS).\n( ) Idade > 60 anos.\n( ) Derrame pleural evidenciado em exame de imagem.\n\nAssinale a sequência correta:",
    "options": [
      "V, V, V, V, V.",
      "V, F, V, F, V.",
      "V, V, V, V, F.",
      "F, V, F, V, V."
    ],
    "correctAnswer": 0,
    "explanation": "O BISAP tem cinco critérios, cada um vale 1 ponto, avaliados nas primeiras 24 horas: BUN > 25 mg/dL, alteração do estado mental (Glasgow < 15), SIRS, idade > 60 anos e derrame pleural na imagem. Escore ≥ 3 indica maior risco de mortalidade. Todos os itens são verdadeiros.",
    "commentary": "V, F, V, F, V (B): exclui estado mental e idade, que fazem parte do escore.\n\nV, V, V, V, F (C): exclui o derrame pleural, que é o 'P' de BISAP (pleural effusion).\n\nF, V, F, V, V (D): exclui BUN e SIRS, que são os critérios 'B' e 'S'.",
    "reference": "Wu et al. – Gut 2008 (escore BISAP); American College of Gastroenterology – Management of acute pancreatitis (2024)",
    "tags": [
      "pancreatite aguda",
      "escore BISAP",
      "gastroenterologia"
    ],
    "tip": "BISAP: BUN, Impaired mental status, SIRS, Age, Pleural effusion."
  },
  {
    "id": "ipsemg2026-41",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "O derrame papilar é uma queixa frequente nos consultórios de ginecologia, podendo ser fisiológico ou patológico. A distinção entre as duas formas é essencial para a conduta adequada. O derrame papilar patológico, que exige investigação histológica ou cirúrgica, apresenta características semiológicas específicas.\n\nAssinale a alternativa que apresenta a descrição correta das características de um derrame papilar suspeito e sua causa benigna mais frequente.",
    "options": [
      "A presença de secreção láctea (galactorreia) fora do período puerperal, mesmo que bilateral e multiductal, é um sinal direto de carcinoma mamário secretor, exigindo investigação com ressonância magnética das mamas.",
      "O derrame papilar provocado, bilateral, multiductal e de coloração esverdeada ou acastanhada é altamente suspeito de malignidade, indicando a necessidade imediata de ductografia e exérese dos ductos principais.",
      "O derrame papilar considerado suspeito ou patológico é aquele que ocorre de forma espontânea, é unilateral, uniductal e apresenta aspecto hemático ou serossanguíneo (\"água de rocha\"), sendo o papiloma intraductal a etiologia benigna mais comumente diagnosticada nesses casos.",
      "O derrame papilar seroso, unilateral e espontâneo em paciente jovem está invariavelmente associado à ectasia ductal, uma condição pré-maligna que requer mastectomia profilática da mama acometida."
    ],
    "correctAnswer": 2,
    "explanation": "O derrame papilar suspeito (patológico) é espontâneo, unilateral, uniductal (orifício único) e de aspecto hemático, serossanguinolento ou em 'água de rocha' (cristalino). A causa mais frequente é benigna: o papiloma intraductal; o carcinoma responde por cerca de 5–15% dos casos.",
    "commentary": "Galactorreia (A): secreção láctea bilateral e multiductal sugere causa endócrina (hiperprolactinemia, medicamentos), não carcinoma.\n\nProvocado, bilateral, multiductal, esverdeado (B): são características de derrame fisiológico ou benigno (ectasia ductal, alterações funcionais).\n\nEctasia ductal (D): é benigna, não pré-maligna, e não indica mastectomia.",
    "reference": "FEBRASGO – Tratado de Ginecologia (2019); INCA – Controle do câncer de mama: documento de consenso",
    "tags": [
      "derrame papilar",
      "papiloma intraductal",
      "mastologia"
    ],
    "tip": "Suspeito: espontâneo, unilateral, uniductal, sanguinolento ou água de rocha."
  },
  {
    "id": "ipsemg2026-42",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 17 anos, nuligesta, procura atendimento ginecológico devido a amenorreia primária. Ao exame físico, apresenta desenvolvimento mamário adequado (Estádio M4 de Tanner) e escassez de pelos pubianos e axilares (Estádio P1/P2 de Tanner). O exame ginecológico revela vagina em fundo cego encurtada e ausência de colo uterino visível. A ultrassonografia pélvica não identifica útero ou ovários na topografia habitual, mas nota-se a presença de estruturas compatíveis com testículos no canal inguinal. O cariótipo realizado é 46,XY.\n\nAssinale a alternativa que apresenta o diagnóstico correto para este quadro clínico e a fisiopatologia associada.",
    "options": [
      "A Agenesia de Müller (Síndrome de Mayer-Rokitansky-Kuster-Hauser) decorre da falha no desenvolvimento dos ductos paramesonéfricos, apresentando cariótipo 46,XX e função ovariana normal, explicando o desenvolvimento mamário, mas contradizendo o achado de 46,XY.",
      "A Síndrome de Turner, caracterizada pelo cariótipo 45,X, cursa com disgenesia gonadal e infantilismo sexual, o que é incompatível com o desenvolvimento mamário adequado observado na paciente descrita.",
      "A Deficiência de 5-alfa-redutase leva à ambiguidade genital ao nascimento devido à falha na conversão de testosterona em di-hidrotestosterona, mas na puberdade ocorre virilização significativa com aumento do clitóris e massa muscular, diferindo do fenótipo feminino descrito.",
      "A Síndrome de Insensibilidade aos Androgênios (SIA) completa caracteriza-se pela incapacidade dos receptores androgênicos de responder à testosterona produzida pelos testículos, resultando em fenilização da genitália externa e desenvolvimento mamário pela aromatização periférica, com ausência de estruturas müllerianas devido à ação do Hormônio Antimülleriano (AMH)."
    ],
    "correctAnswer": 3,
    "explanation": "Cariótipo 46,XY com fenótipo feminino, mamas desenvolvidas, pelos escassos, vagina curta em fundo cego, sem útero e com testículos inguinais = síndrome de insensibilidade completa aos androgênios. O receptor androgênico não responde, a genitália externa se feminiza, a testosterona é aromatizada em estradiol (mamas) e o hormônio antimülleriano dos testículos impede a formação de útero e trompas.",
    "commentary": "Agenesia mülleriana (A): tem cariótipo 46,XX, ovários normais e pelos normais.\n\nTurner (B): 45,X com disgenesia gonadal, sem desenvolvimento mamário espontâneo.\n\nDeficiência de 5-alfa-redutase (C): genitália ambígua e virilização na puberdade, sem mamas.",
    "reference": "FEBRASGO – Tratado de Ginecologia (2019); Speroff – Endocrinologia Ginecológica Clínica e Infertilidade, 9ª ed.",
    "tags": [
      "amenorreia primária",
      "insensibilidade androgênica",
      "distúrbios da diferenciação sexual",
      "ginecologia endócrina"
    ],
    "tip": "Mamas sem pelos, sem útero, 46,XY = insensibilidade androgênica."
  },
  {
    "id": "ipsemg2026-43",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "O rastreamento do câncer do colo do útero no Brasil segue diretrizes específicas quanto à idade de início, periodicidade e população-alvo. A estratégia visa maximizar os benefícios da detecção de lesões precursoras e minimizar os danos do sobrediagnóstico e sobretratamento.\n\nAssinale a alternativa que apresenta a recomendação correta do Ministério da Saúde para o início do rastreamento com citologia oncótica (Papanicolau).",
    "options": [
      "O rastreamento deve começar aos 21 anos para todas as mulheres, independentemente da atividade sexual, seguindo o padrão internacional de prevenção primária do câncer cervical.",
      "O exame citopatológico deve ser iniciado logo após o início da atividade sexual (coimarca), independentemente da idade da paciente, para garantir a detecção precoce de lesões induzidas pelo HPV desde o primeiro contato.",
      "O rastreamento deve ser iniciado aos 25 anos de idade para mulheres que já iniciaram atividade sexual, sendo que antes dessa idade a prevalência de infecções por HPV é alta, mas a maioria regride espontaneamente, e o rastreamento precoce leva a intervenções desnecessárias em lesões de baixo grau.",
      "A coleta de citologia deve ser iniciada aos 30 anos, juntamente com o teste de DNA-HPV, sendo desnecessário qualquer exame de rastreamento antes dessa idade devido à vacinação contra o HPV."
    ],
    "correctAnswer": 2,
    "explanation": "As Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (INCA, 2016) recomendam iniciar a citologia aos 25 anos em mulheres que já tiveram atividade sexual, a cada 3 anos após dois exames normais anuais, até 64 anos. Antes dos 25, infecções e lesões de baixo grau regridem espontaneamente e o rastreio leva a sobretratamento. Obs.: o MS vem implantando o rastreio por DNA-HPV (a partir dos 25 anos, a cada 5 anos), mas a idade de início continua 25 anos.",
    "commentary": "21 anos (A): é a recomendação norte-americana, não a brasileira; e só para quem iniciou atividade sexual.\n\nLogo após a coitarca (B): não se recomenda pelo sobrediagnóstico em mulheres jovens.\n\n30 anos com DNA-HPV (D): o início no Brasil é aos 25 anos; a vacinação não dispensa o rastreio.",
    "reference": "INCA – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2ª ed. (2016)",
    "tags": [
      "rastreamento do câncer do colo do útero",
      "HPV",
      "prevenção"
    ],
    "tip": "Colo do útero (Brasil): 25 a 64 anos."
  },
  {
    "id": "ipsemg2026-44",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "A sífilis na gestação representa um grave problema de saúde pública devido ao risco de transmissão vertical e sífilis congênita. O tratamento adequado da gestante é a única forma eficaz de prevenção. Uma gestante de 24 semanas, com diagnóstico de sífilis latente tardia e histórico comprovado de anafilaxia grave à penicilina (reação IgE mediada), necessita de tratamento.\n\nAssinale a alternativa que apresenta a conduta preconizada pelo Ministério da Saúde do Brasil para este caso.",
    "options": [
      "A paciente deve ser submetida à dessensibilização à penicilina em ambiente hospitalar e, posteriormente, tratada com Penicilina G Benzatina, pois este é o único medicamento capaz de atravessar a barreira placentária e tratar adequadamente o feto, prevenindo a sífilis congênita.",
      "A Ceftriaxona 1 g intravenosa ou intramuscular diariamente por 10 a 14 dias é a alternativa de escolha, pois as cefalosporinas não apresentam reação cruzada com penicilinas e tratam eficazmente a infecção fetal.",
      "O tratamento deve ser realizado com Doxiciclina 100 mg via oral a cada 12 horas por 30 dias, pois as tetraciclinas são seguras no segundo trimestre e eficazes contra o Treponema pallidum, evitando o risco de choque anafilático pela penicilina.",
      "O uso de Eritromicina ou Azitromicina é recomendado como alternativa segura à penicilina em gestantes alérgicas, garantindo o tratamento materno e fetal com eficácia comparável à penicilina benzatina."
    ],
    "correctAnswer": 0,
    "explanation": "Na gestante com sífilis, a única droga que trata adequadamente o feto e previne a sífilis congênita é a penicilina benzatina. Diante de alergia grave confirmada, o Ministério da Saúde recomenda a dessensibilização em ambiente hospitalar e, em seguida, o tratamento com penicilina (sífilis latente tardia: 2,4 milhões UI IM semanais por 3 semanas).",
    "commentary": "Ceftriaxona (B): pode ser usada em situações de falta de penicilina, mas o tratamento da gestante com outra droga não é considerado adequado para prevenir sífilis congênita; além disso, há reação cruzada possível em anafilaxia.\n\nDoxiciclina (C): é contraindicada na gestação.\n\nEritromicina/azitromicina (D): não atravessam bem a placenta, há resistência do T. pallidum aos macrolídeos, e o recém-nascido é considerado não tratado.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "sífilis na gestação",
      "dessensibilização à penicilina",
      "sífilis congênita",
      "pré-natal"
    ],
    "tip": "Gestante alérgica à penicilina: dessensibilizar e tratar com benzatina."
  },
  {
    "id": "ipsemg2026-45",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "A endometriose é uma doença inflamatória crônica estrogênio-dependente, caracterizada pela presença de tecido endometrial fora da cavidade uterina. O manejo clínico da endometriose visa principalmente o controle da dor pélvica. Sobre as opções terapêuticas farmacológicas e seus mecanismos de ação, a alternativa correta que fundamenta o uso empírico de medicações é apresentada abaixo.",
    "options": [
      "O tratamento empírico com progestogênios, contraceptivos orais combinados ou análogos de GnRH é recomendado para pacientes com suspeita clínica de endometriose e dor pélvica, sem a necessidade de confirmação cirúrgica prévia, visando a supressão da ovulação, a atrofia dos implantes e a redução do processo inflamatório.",
      "O uso de inibidores da aromatase é a primeira linha de tratamento em mulheres jovens com endometriose, pois bloqueia a produção ovariana de estrogênio sem causar os efeitos colaterais de hipoestrogenismo sistêmico ou perda de massa óssea.",
      "O tratamento clínico com anti-inflamatórios não esteroidais (AINEs) isoladamente é capaz de promover a regressão das lesões endometrióticas profundas, sendo superior à terapia hormonal no controle da progressão da doença a longo prazo.",
      "A confirmação histopatológica por videolaparoscopia é mandatória antes de iniciar qualquer tratamento medicamentoso hormonal, pois o uso de progestogênios em pacientes sem endometriose pode agravar quadros de dor pélvica de outra etiologia."
    ],
    "correctAnswer": 0,
    "explanation": "Diante de suspeita clínica de endometriose com dor pélvica, recomenda-se tratamento empírico (progestagênios, contraceptivos combinados, eventualmente análogos de GnRH) sem necessidade de confirmação cirúrgica prévia. A supressão hormonal bloqueia a ovulação e atrofia os implantes, reduzindo a inflamação e a dor.",
    "commentary": "Inibidores da aromatase (B): são de segunda linha, reservados a casos refratários, e causam hipoestrogenismo e perda óssea.\n\nAINEs isolados (C): aliviam a dor, mas não fazem regredir as lesões nem controlam a progressão.\n\nLaparoscopia obrigatória (D): as diretrizes atuais (ESHRE 2022) dispensam a confirmação cirúrgica antes do tratamento empírico.",
    "reference": "ESHRE – Guideline: Endometriosis (2022); FEBRASGO – Endometriose (Protocolo, 2021)",
    "tags": [
      "endometriose",
      "dor pélvica",
      "progestagênios",
      "ginecologia"
    ],
    "tip": "Endometriose: trate empiricamente; laparoscopia não é pré-requisito."
  },
  {
    "id": "ipsemg2026-46",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "O sistema de classificação PALM-COEIN, desenvolvido pela FIGO (Federação Internacional de Ginecologia e Obstetrícia), padroniza as etiologias do Sangramento Uterino Anormal (SUA) em componentes estruturais (PALM) e não estruturais (COEIN). Sobre a correta categorização das causas de sangramento neste sistema, registre V para verdadeiro e F para falso nas afirmativas a seguir.\n\n( ) A Coagulopatia (C) é uma causa classificada como não estrutural, sendo a Doença de von Willebrand uma das etiologias mais prevalentes em adolescentes com sangramento menstrual intenso desde a menarca.\n( ) A Adenomiose (A) é classificada como uma causa estrutural (PALM), caracterizada pela presença de glândulas e estroma endometrial no miométrio, cujo diagnóstico pode ser sugerido por critérios ultrassonográficos ou de ressonância magnética.\n( ) Os Pólipos endometriais (P) são classificados no grupo das causas não estruturais (COEIN), pois representam um crescimento funcional do endométrio que não altera a anatomia da cavidade uterina.\n( ) O Leiomioma (L) é subdividido em submucoso e outros, sendo que os leiomiomas subserosos são os principais responsáveis pelo sangramento uterino anormal devido à sua grande superfície de contato com o endométrio.\n\nAssinale a alternativa que apresenta a sequência correta, de cima para baixo.",
    "options": [
      "V, V, F, F.",
      "F, V, F, V.",
      "V, F, V, F.",
      "V, V, V, F."
    ],
    "correctAnswer": 0,
    "explanation": "No PALM-COEIN, coagulopatia é causa não estrutural, e a doença de von Willebrand é a mais comum em adolescentes com sangramento intenso desde a menarca (V). Adenomiose é estrutural, com diagnóstico sugerido por ultrassonografia ou ressonância (V). Pólipos são estruturais — o 'P' de PALM (F). Leiomiomas são subdivididos em submucosos e outros; os que mais sangram são os submucosos, que distorcem a cavidade, e não os subserosos (F). Sequência: V, V, F, F.",
    "commentary": "F, V, F, V (B): nega a coagulopatia como causa não estrutural e aceita os subserosos como principais causadores de sangramento.\n\nV, F, V, F (C): nega a adenomiose como estrutural e coloca o pólipo no grupo não estrutural.\n\nV, V, V, F (D): coloca o pólipo no COEIN — ele pertence ao PALM.",
    "reference": "Munro et al. – FIGO classification system (PALM-COEIN) for causes of abnormal uterine bleeding, Int J Gynaecol Obstet 2018; FEBRASGO – Sangramento uterino anormal (Protocolo, 2021)",
    "tags": [
      "sangramento uterino anormal",
      "PALM-COEIN",
      "doença de von Willebrand",
      "ginecologia"
    ],
    "tip": "PALM = estrutural (Pólipo, Adenomiose, Leiomioma, Malignidade)."
  },
  {
    "id": "ipsemg2026-47",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "A Síndrome dos Ovários Policísticos (SOP) é uma das principais causas de anovulação crônica e hiperandrogenismo em mulheres em idade reprodutiva. O diagnóstico é baseado nos Critérios de Rotterdam, exigindo a exclusão de outras etiologias. Além das repercussões reprodutivas, a SOP está associada a distúrbios metabólicos significativos.\n\nAssinale a alternativa que apresenta a definição diagnóstica correta e as implicações metabólicas desta síndrome.",
    "options": [
      "A resistência insulínica é um critério diagnóstico obrigatório para a SOP, devendo ser demonstrada por meio de curva glicêmica e dosagem de insulina basal antes de se estabelecer o diagnóstico definitivo da síndrome.",
      "O tratamento da anovulação na SOP deve priorizar o uso de agonistas de GnRH de forma contínua para suprimir a produção ovariana de androgênios, restaurando assim os ciclos menstruais ovulatórios espontâneos.",
      "A presença de ovários com aspecto micropolicístico à ultrassonografia é condição indispensável (sine qua non) para o diagnóstico de SOP em todos os fenotipos, inclusive naqueles com hiperandrogenismo e anovulação.",
      "O diagnóstico requer a presença de pelo menos dois dos três critérios: oligo/anovulação, hiperandrogenismo clínico e/ou laboratorial e morfologia ovariana policística à ultrassonografia, sendo mandatória a exclusão de hiperplasia adrenal congênita não clássica, tumores secretores de androgênios e síndrome de Cushing."
    ],
    "correctAnswer": 3,
    "explanation": "Pelos critérios de Rotterdam, a SOP exige 2 de 3: oligo/anovulação, hiperandrogenismo clínico ou laboratorial e morfologia ovariana policística à ultrassonografia — após excluir outras causas (hiperplasia adrenal congênita não clássica, tumores secretores de androgênios, Cushing, hiperprolactinemia, tireoidopatia). A resistência insulínica é frequente e aumenta o risco metabólico, mas não é critério diagnóstico.",
    "commentary": "Resistência insulínica obrigatória (A): não faz parte dos critérios; é comorbidade a investigar.\n\nAgonistas de GnRH (B): não são tratamento da anovulação; a indução da ovulação é feita com letrozol (primeira linha) ou citrato de clomifeno.\n\nUltrassonografia indispensável (C): o fenótipo clássico (hiperandrogenismo + anovulação) dispensa a morfologia ovariana.",
    "reference": "Teede et al. – International evidence-based guideline for the assessment and management of PCOS (2023); FEBRASGO – Síndrome dos ovários policísticos (2023)",
    "tags": [
      "síndrome dos ovários policísticos",
      "critérios de Rotterdam",
      "hiperandrogenismo",
      "ginecologia endócrina"
    ],
    "tip": "Rotterdam: 2 de 3 + exclusão de outras causas."
  },
  {
    "id": "ipsemg2026-48",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "O câncer de ovário epitelial é frequentemente diagnosticado em estádios avançados devido à ausência de sintomas específicos iniciais. O estadiamento cirúrgico adequado é o pilar fundamental para o prognóstico e definição da terapia adjuvante.\n\nAssinale a alternativa que apresenta a descrição correta dos procedimentos obrigatórios para o estadiamento cirúrgico completo de um câncer de ovário aparentemente inicial.",
    "options": [
      "A linfadenectomia pode ser omitida em tumores mucinosos ou se a paciente tiver mais de 70 anos, pois a disseminação linfática é rara nesses subtipos histológicos e a morbidade do procedimento não justifica sua realização.",
      "A biópsia de congelação intraoperatória que confirma malignidade autoriza o cirurgião a realizar apenas a remoção dos anexos afetados, devendo a paciente ser reoperada posteriormente para completar o estadiamento se a histologia final confirmar o diagnóstico.",
      "O estadiamento completo exige histerectomia total, salpingo-ooforectomia bilateral, omentectomia infracólica, lavada peritoneal (ou coleta de líquido ascítico), biópsias peritoneais múltiplas (incluindo goteiras paracólicas e cúpula diafragmática) e linfadenectomia pélvica e para-aórtica sistemática.",
      "A realização apenas da salpingo-ooforectomia bilateral e histerectomia é suficiente para o estadiamento, desde que a tomografia computadorizada pré-operatória não evidencie linfonodomegalias ou implantes peritoneais visíveis."
    ],
    "correctAnswer": 2,
    "explanation": "O estadiamento cirúrgico completo do câncer de ovário aparentemente inicial inclui: lavado peritoneal (ou coleta de ascite), inventário da cavidade, histerectomia total com salpingo-ooforectomia bilateral, omentectomia infracólica, biópsias peritoneais múltiplas (goteiras, pelve, diafragma) e linfadenectomia pélvica e para-aórtica. Cerca de um terço dos casos 'iniciais' sobe de estádio com esse estadiamento.",
    "commentary": "Omitir linfadenectomia (A): nos tumores mucinosos expansivos a linfadenectomia pode ser omitida, mas não por idade, e essa não é a regra geral do estadiamento completo.\n\nSó anexectomia e reoperação (B): confirmada a malignidade pela congelação, o estadiamento deve ser completado no mesmo ato.\n\nTC normal dispensa estadiamento (D): a TC não detecta micrometástases; o estadiamento é cirúrgico.",
    "reference": "FIGO – Staging of cancer of the ovary, fallopian tube and peritoneum (2014); NCCN Guidelines – Ovarian Cancer (2024)",
    "tags": [
      "câncer de ovário",
      "estadiamento cirúrgico",
      "oncologia ginecológica"
    ],
    "tip": "Ovário: estadiamento é cirúrgico — lavado, HTA+SOB, omento, biópsias e linfonodos."
  },
  {
    "id": "ipsemg2026-49",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "A fisiologia do ciclo menstrual envolve uma regulação neuroendócrina complexa, onde a fase folicular é determinante para a seleção do oócito a ser ovulado. Durante a transição da fase lútea para a fase folicular, ocorrem alterações hormonais específicas que permitem o recrutamento de uma nova coorte folicular. A dinâmica das gonadotrofinas e dos esteroides sexuais nesse período é caracterizada por um padrão de retroalimentação que garante a ciclicidade. O evento hormonal que marca o início do recrutamento folicular e a justificativa fisiológica para sua ocorrência estão corretamente descritos a seguir.\n\nAssinale a alternativa com a descrição correta.",
    "options": [
      "A manutenção de níveis elevados de estradiol durante a fase menstrual inibe a secreção de FSH, garantindo que apenas o folículo com maior quantidade de receptores de LH seja selecionado para a ovulação.",
      "O pico de progesterona secretado pelos folículos em desenvolvimento exerce retroalimentação positiva sobre o hipotálamo, aumentando a frequência de pulsos de Hormônio Liberador de Gonadotrofina (GnRH) e favorecendo o crescimento folicular.",
      "O aumento dos níveis de Hormônio Folículo-Estimulante (FSH) ocorre em resposta à queda dos níveis de inibina A, estradiol e progesterona decorrente da regressão do corpo lúteo do ciclo anterior, permitindo o resgate de folículos antrais da atresia.",
      "A elevação dos níveis de Hormônio Luteinizante (LH) estimula diretamente as células da granulosa a produzirem inibina B, que por sua vez recruta os folículos primordiais independentemente do FSH."
    ],
    "correctAnswer": 2,
    "explanation": "Com a regressão do corpo lúteo no fim da fase lútea, caem estradiol, progesterona e inibina A. A perda dessa retroalimentação negativa eleva o FSH (aumento intercíclico), que resgata da atresia uma coorte de folículos antrais e inicia o recrutamento do novo ciclo.",
    "commentary": "Estradiol alto na menstruação (A): o estradiol está baixo no início do ciclo; a seleção do dominante depende de receptores de FSH, não de LH.\n\nPico de progesterona folicular (B): a progesterona vem do corpo lúteo, e em fase lútea reduz a frequência dos pulsos de GnRH.\n\nLH recruta via inibina B (D): a inibina B é produzida pela granulosa sob estímulo de FSH; os folículos primordiais iniciam o crescimento de forma independente de gonadotrofinas, mas o recrutamento cíclico depende do FSH.",
    "reference": "Speroff – Endocrinologia Ginecológica Clínica e Infertilidade, 9ª ed.; FEBRASGO – Tratado de Ginecologia (2019)",
    "tags": [
      "ciclo menstrual",
      "FSH",
      "fisiologia reprodutiva",
      "ginecologia endócrina"
    ],
    "tip": "Corpo lúteo cai → FSH sobe → nova coorte folicular."
  },
  {
    "id": "ipsemg2026-50",
    "topography": "4.2",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "A avaliação urodinâmica é um exame complementar importante na investigação da incontinência urinária complexa ou antes de procedimentos cirúrgicos. A interpretação correta dos parâmetros urodinâmicos permite diferenciar os tipos de incontinência e guiar o tratamento. Um achado específico durante a fase de enchimento ou manobra de esforço define o diagnóstico funcional.\n\nA correlação correta entre o achado urodinâmico e o diagnóstico clínico é:",
    "options": [
      "O fluxo urinário contínuo com baixa pressão do detrusor durante a fase miccional, associado a resíduo pós-miccional elevado, é característico da Incontinência Urinária de Esforço pura, causada por hipermobilidade uretral.",
      "A perda de urina que ocorre na ausência de contração do detrusor, com uma Pressão de Perda ao Esforço (PPE ou VLPP) superior a 90 cmH2O, é indicativa de Deficiência Esfincteriana Intrínseca grave, exigindo tratamentos compressivos como o sling retropúbico.",
      "A presença de contrações involuntárias do músculo detrusor durante a fase de cistometria (enchimento), associadas ou não a perda urinária, define o diagnóstico urodinâmico de hiperatividade detrusora, que clinicamente se correlaciona com a síndrome da bexiga hiperativa.",
      "A ausência de perda urinária aos esforços com bexiga cheia (capacidade cistométrica máxima) e a presença de um fluxo miccional em forma de sino excluem completamente o diagnóstico de incontinência urinária, dispensando tratamento."
    ],
    "correctAnswer": 2,
    "explanation": "Contrações involuntárias do detrusor durante a cistometria de enchimento, com ou sem perda urinária, definem hiperatividade detrusora, correlato urodinâmico da síndrome da bexiga hiperativa (urgência, com ou sem urge-incontinência).",
    "commentary": "Fluxo contínuo de baixa pressão com resíduo alto (A): sugere hipocontratilidade detrusora ou obstrução, não incontinência de esforço.\n\nVLPP > 90 cmH₂O (B): pressão de perda alta indica hipermobilidade uretral; a deficiência esfincteriana intrínseca tem VLPP baixa (< 60 cmH₂O).\n\nAusência de perda no exame (D): o exame pode não reproduzir a queixa; um estudo normal não exclui incontinência nem dispensa tratamento.",
    "reference": "ICS – International Continence Society standardisation of urodynamic terminology (2002/2016); FEBRASGO – Uroginecologia (Protocolo, 2021)",
    "tags": [
      "urodinâmica",
      "bexiga hiperativa",
      "incontinência urinária",
      "uroginecologia"
    ],
    "tip": "Contração involuntária no enchimento = hiperatividade detrusora."
  },
  {
    "id": "ipsemg2026-51",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "A Terapia Hormonal (TH) no climatério é indicada para o alívio dos sintomas vasomotores e da síndrome geniturinária da menopausa, devendo ser individualizada. O conceito de \"janela de oportunidade\" é fundamental para a segurança cardiovascular do tratamento.\n\nAnalise a recomendação correta sobre a prescrição da TH sistêmica considerando os riscos e benefícios cardiovasculares e assinale a alternativa correta:",
    "options": [
      "A Terapia Hormonal combinada (estrogênio e progestogênio) aumenta o risco de doença arterial coronariana independentemente da idade de início ou do tempo de menopausa, sendo contraindicada para proteção cardiovascular primária ou secundária em qualquer faixa etária.",
      "O uso de estrogênio isolado em mulheres histerectomizadas iniciado após os 65 anos demonstra maior eficácia na prevenção de eventos cardiovasculares do que o início precoce, devido à estabilização das placas ateroscleróticas calcificadas.",
      "A via oral é preferível à via transdérmica em pacientes com risco cardiovascular moderado, pois a primeira passagem hepática induz a produção de fatores de coagulação que protegem contra fenômenos hemorrágicos vasculares.",
      "O início da Terapia Hormonal em mulheres com menos de 60 anos ou com menos de 10 anos de menopausa está associado a um perfil de segurança favorável, podendo promover benefícios na redução do risco de doença coronariana e mortalidade global, diferentemente do início tardio."
    ],
    "correctAnswer": 3,
    "explanation": "Pela hipótese da janela de oportunidade, a terapia hormonal iniciada antes dos 60 anos ou com menos de 10 anos de menopausa tem perfil de segurança favorável e pode reduzir doença coronariana e mortalidade geral. Iniciada tardiamente, aumenta o risco de eventos cardiovasculares. Ainda assim, não deve ser prescrita só para prevenção cardiovascular.",
    "commentary": "Aumento de risco em qualquer idade (A): o risco coronariano depende do momento de início; a contraindicação vale para início tardio e para prevenção secundária.\n\nEstrogênio após 65 anos (B): o início tardio é justamente o de maior risco, sem benefício cardiovascular.\n\nVia oral preferível (C): a via transdérmica é preferível em quem tem risco cardiovascular ou trombótico, por evitar a primeira passagem hepática, que aumenta fatores de coagulação (pró-trombótico).",
    "reference": "The Menopause Society – Hormone Therapy Position Statement (2022); FEBRASGO/ABRASSO – Consenso brasileiro de terapêutica hormonal da menopausa (2018)",
    "tags": [
      "climatério",
      "terapia hormonal",
      "janela de oportunidade",
      "ginecologia"
    ],
    "tip": "TH: < 60 anos ou < 10 anos de menopausa = janela favorável."
  },
  {
    "id": "ipsemg2026-52",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 28 anos, nuligesta, portadora de Lúpus Eritematoso Sistêmico (LES) com presença de anticorpos antifosfolípides positivos e história pregressa de trombose venosa profunda, deseja iniciar um método contraceptivo. Ela não apresenta atividade de doença lúpica no momento. Segundo os Critérios de Elegibilidade Médica da Organização Mundial da Saúde (OMS), a escolha do método contraceptivo deve considerar o risco trombótico e a doença de base.\n\nA opção contraceptiva mais adequada, classificada como Categoria 1 ou 2 para esta paciente, é:",
    "options": [
      "O contraceptivo oral combinado de baixa dose é Categoria 2, pois o estrogênio em baixa dosagem não aumenta significativamente o risco trombótico em pacientes anticoaguladas ou com anticorpos positivos.",
      "O DIU liberador de levonorgestrel é Categoria 1, pois a ação hormonal é exclusivamente local, não havendo absorção sistêmica suficiente para interagir com os anticorpos antifosfolípides ou aumentar o risco vascular.",
      "O Dispositivo Intrauterino (DIU) de cobre é classificado como Categoria 1 (sem restrições) para pacientes com LES e anticorpos antifosfolípides positivos, pois não possui efeitos hormonais que interfiram na coagulação ou na atividade da doença.",
      "O acetato de medroxiprogesterona de depósito injetável é Categoria 1, sendo o método de primeira escolha devido à sua capacidade de reduzir o risco de crises lúpicas e ausência de efeito trombogênico."
    ],
    "correctAnswer": 2,
    "explanation": "Pelos Critérios de Elegibilidade da OMS, lúpus com anticorpos antifosfolípides positivos é categoria 4 para métodos com estrogênio e categoria 3 para todos os métodos só de progestagênio (incluindo DIU-LNG e injetável trimestral). O DIU de cobre, sem hormônio, é categoria 1 — o método mais adequado para esta paciente.",
    "commentary": "Contraceptivo combinado (A): categoria 4 (risco inaceitável) no LES com antifosfolípides; o estrogênio aumenta o risco trombótico.\n\nDIU-LNG (B): categoria 3 no LES com antifosfolípides positivos; há absorção sistêmica pequena do levonorgestrel.\n\nAcetato de medroxiprogesterona (D): categoria 3 no LES com antifosfolípides; não reduz crises e tem efeito sobre lipídios e massa óssea.",
    "reference": "OMS – Medical eligibility criteria for contraceptive use, 5ª ed. (2015)",
    "tags": [
      "contracepção",
      "critérios de elegibilidade da OMS",
      "lúpus",
      "síndrome antifosfolípide",
      "DIU de cobre"
    ],
    "tip": "Antifosfolípide positivo: DIU de cobre é o único categoria 1."
  },
  {
    "id": "ipsemg2026-53",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "Os teratomas císticos maduros (cistos dermoides) são os tumores germinativos mais comuns do ovário, ocorrendo frequentemente em mulheres jovens. Apresentam características clínicas e de imagem peculiares.\n\nA alternativa que descreve corretamente uma característica ou complicação associada a este tipo de tumor é:",
    "options": [
      "O tratamento de escolha para teratomas menores de 10 cm em mulheres jovens é a aspiração guiada por ultrassom, visando esvaziar o conteúdo sebáceo e evitar a cirurgia ovariana que poderia comprometer a reserva folicular.",
      "A presença de calcificações grosseiras semelhantes a dentes ou ossos no interior do cisto à ultrassonografia ou radiografia é um sinal patognomônico de imaturidade do teratoma, indicando a necessidade de quimioterapia adjuvante após a cirurgia.",
      "A transformação maligna ocorre em mais de 50% dos casos de teratoma cístico maduro em pacientes na menacme, sendo a degeneração para coriocarcinoma o tipo histológico mais comum encontrado nessa evolução.",
      "O teratoma cístico maduro é composto por tecidos bem diferenciados derivados de pelo menos dois folhetos embrionários (ectoderme, mesoderme, endoderme), sendo a torção anexial a complicação aguda mais frequente devido ao seu peso e mobilidade, superando o risco de ruptura."
    ],
    "correctAnswer": 3,
    "explanation": "O teratoma cístico maduro (cisto dermoide) contém tecidos maduros de dois ou três folhetos embrionários (pele, pelos, sebo, dentes, osso). A complicação aguda mais comum é a torção anexial, mais frequente que a ruptura (que causa peritonite química) e muito mais que a transformação maligna (≈ 0,2–2%, em geral carcinoma espinocelular, em mulheres pós-menopausa).",
    "commentary": "Aspiração guiada (A): contraindicada — risco de derramar o conteúdo e causar peritonite química; o tratamento é a cistectomia preservando o ovário.\n\nCalcificações = imaturidade (B): dentes e osso são típicos do teratoma maduro; imaturidade é diagnóstico histológico (neuroepitélio imaturo).\n\nMalignização > 50% (C): é rara (≈ 1%), e o tipo mais comum é o carcinoma espinocelular, não o coriocarcinoma.",
    "reference": "FEBRASGO – Tratado de Ginecologia (2019); Berek & Novak – Tratado de Ginecologia, 16ª ed.",
    "tags": [
      "teratoma cístico maduro",
      "tumores de ovário",
      "torção anexial",
      "ginecologia"
    ],
    "tip": "Cisto dermoide: complicação mais comum = torção."
  },
  {
    "id": "ipsemg2026-54",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "As vulvovaginites constituem a queixa ginecológica mais comum na infância. A anatomia e a fisiologia da região genital pré-puberal predispõem a infecções e inflamações.\n\nDiante de uma criança de 5 anos com queixa de corrimento vaginal, prurido e hiperemia vulvar, a etiologia mais frequente e a abordagem inicial correta são:",
    "options": [
      "A vaginose bacteriana por Gardnerella vaginalis é a etiologia predominante, exigindo tratamento com Metronidazol oral, uma vez que a transmissão ocorre frequentemente por fômites em ambientes escolares.",
      "A presença de corpo estranho intravaginal deve ser a primeira hipótese diagnóstica em qualquer criança com corrimento, sendo mandatória a realização de vaginoscopia sob sedação antes de qualquer tratamento clínico.",
      "A infecção por Candida albicans é a principal causa de vulvovaginite na infância devido ao uso frequente de fraldas e umidade, devendo ser tratada com antifúngicos tópicos ou orais como primeira linha.",
      "A vulvovaginite inespecífica, causada por fatores irritativos locais, higiene inadequada e hipoestrogenismo fisiológico, é a causa mais comum (75% dos casos), sendo a conduta inicial baseada em medidas de higiene, banhos de assento e afastamento de irritantes, sem necessidade de antibioticoterapia sistêmica imediata."
    ],
    "correctAnswer": 3,
    "explanation": "Na infância, a vulvovaginite mais comum (≈ 75%) é a inespecífica: higiene inadequada (limpeza de trás para frente), irritantes (sabonetes, roupas), hipoestrogenismo fisiológico (mucosa fina, pH neutro) e proximidade do ânus. O tratamento inicial é higiene, banhos de assento e retirada de irritantes, sem antibiótico sistêmico.",
    "commentary": "Vaginose bacteriana (A): é infecção típica da mulher em idade reprodutiva; na criança não é a principal causa.\n\nCorpo estranho (B): deve ser pensado em corrimento persistente, fétido ou sanguinolento, mas não é a primeira hipótese em toda criança nem exige vaginoscopia inicial.\n\nCandida (C): é rara na criança fora das fraldas e sem fatores de risco (diabetes, antibiótico), porque o meio hipoestrogênico não favorece o fungo.",
    "reference": "FEBRASGO – Ginecologia infanto-puberal (Protocolo, 2021); SBP – Vulvovaginites na infância",
    "tags": [
      "vulvovaginite na infância",
      "ginecologia infanto-puberal",
      "higiene"
    ],
    "tip": "Criança com corrimento: primeiro higiene; vulvovaginite inespecífica é a regra."
  },
  {
    "id": "ipsemg2026-55",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 26 anos, nuligesta, apresenta citologia oncótica com resultado de Lesão Intraepitelial de Alto Grau (HSIL). A colposcopia é satisfatória (junção escamocolunar visível) e identifica uma lesão acetobranca densa com pontilhado grosseiro no lábio anterior. A biópsia dirigida confirma Neoplasia Intraepitelial Cervical grau 3 (NIC 3).\n\nConsiderando a idade da paciente e o desejo reprodutivo futuro, a conduta terapêutica adequada é:",
    "options": [
      "A cauterização da lesão com crioterapia ou laser (terapia destrutiva) é a melhor opção, pois a NIC 3 é uma lesão superficial que não requer análise histopatológica da peça, minimizando o risco de insuficiência istmocervical futura.",
      "A realização de procedimento excisional da zona de transformação (EZT/CAF/LLETZ) ou conização é o tratamento preferencial, pois permite a remoção completa da lesão e fornece amostra para avaliação histopatológica das margens e exclusão de microinvasão, preservando o útero.",
      "O seguimento semestral com citologia e colposcopia por 2 anos é a conduta recomendada, uma vez que a maioria das lesões de alto grau (NIC 3) em mulheres com menos de 30 anos regride espontaneamente, evitando-se intervenções cirúrgicas desnecessárias.",
      "A histerectomia total é a conduta de escolha imediata para NIC 3, visto que se trata de um carcinoma in situ com risco iminente de invasão estromal e metástase linfática, não sendo seguro preservar o órgão em nenhuma faixa etária."
    ],
    "correctAnswer": 1,
    "explanation": "NIC 3 em mulher de 26 anos com junção escamocolunar visível (zona de transformação tipo 1) deve ser tratada com excisão da zona de transformação (EZT/CAF/LLETZ), que remove a lesão e fornece peça para avaliar margens e excluir microinvasão, preservando o útero. A conduta expectante é aceita apenas para NIC 2 em mulheres jovens; o 'ver e tratar' também é opção.",
    "commentary": "Terapia destrutiva (A): não fornece peça histológica nem exclui microinvasão; não é o tratamento preferencial da NIC 3.\n\nSeguimento semestral (C): a NIC 3 tem baixo potencial de regressão e alto risco de progressão; a expectativa só se aplica à NIC 2 em mulheres < 25–30 anos.\n\nHisterectomia (D): é tratamento excessivo; a NIC 3 é lesão pré-invasiva tratada com excisão local.",
    "reference": "INCA – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2ª ed. (2016)",
    "tags": [
      "NIC 3",
      "excisão da zona de transformação",
      "colposcopia",
      "HSIL",
      "patologia cervical"
    ],
    "tip": "NIC 3: excisão da zona de transformação, mesmo em jovem."
  },
  {
    "id": "ipsemg2026-56",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "O câncer de mama é uma doença heterogênea, e a classificação molecular baseada na imuno-histoquímica é fundamental para o prognóstico e a definição terapêutica. Os subtipos intrínsecos (Luminal A, Luminal B, HER2 superexpresso e Triplo-negativo) apresentam comportamentos biológicos distintos.\n\nA alternativa que descreve corretamente o perfil imuno-histoquímico e a abordagem terapêutica sistêmica preferencial para o subtipo Luminal A é:",
    "options": [
      "O subtipo Luminal A é definido pela ausência de expressão de receptores hormonais (RE e RP negativos) e HER2 negativo, sendo a quimioterapia adjuvante a única opção sistêmica eficaz, uma vez que não há alvo para terapias biológicas.",
      "O subtipo Luminal A caracteriza-se pela presença de Receptores de Estrogênio (RE) e/ou Progesterona (RP) positivos, superexpressão de HER2 negativa e baixo índice de proliferação celular (Ki67), sendo a hormonioterapia (endocrinoterapia) a base do tratamento sistêmico adjuvante, muitas vezes dispensando a quimioterapia.",
      "O subtipo Luminal A apresenta Receptores de Estrogênio positivos, mas Receptores de Progesterona negativos e Ki67 elevado, exigindo tratamento agressivo com quimioterapia citotóxica combinada e imunoterapia devido ao alto risco de recorrência.",
      "O subtipo Luminal A caracteriza-se pela positividade simultânea para receptores hormonais e HER2 (triplo-positivo), beneficiando-se da terapia anti-HER2 (Trastuzumabe) associada à hormonioterapia, sem necessidade de quimioterapia."
    ],
    "correctAnswer": 1,
    "explanation": "O subtipo Luminal A é receptor de estrogênio positivo, receptor de progesterona positivo (geralmente alto), HER2 negativo e Ki67 baixo. Tem o melhor prognóstico, e a base do tratamento sistêmico é a hormonioterapia (tamoxifeno ou inibidor de aromatase); a quimioterapia frequentemente é dispensada (pode ser guiada por assinaturas genômicas).",
    "commentary": "RE e RP negativos (A): descreve o triplo-negativo.\n\nRP negativo e Ki67 alto (C): descreve o Luminal B.\n\nHER2 positivo (D): é o Luminal B HER2-positivo (triplo-positivo), que recebe anti-HER2 associado à quimioterapia.",
    "reference": "St. Gallen International Consensus (2013/2023); INCA – Câncer de mama: documento de consenso",
    "tags": [
      "câncer de mama",
      "subtipos moleculares",
      "hormonioterapia",
      "mastologia",
      "oncologia"
    ],
    "tip": "Luminal A: RH+, HER2−, Ki67 baixo → hormonioterapia."
  },
  {
    "id": "ipsemg2026-57",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "O período pós-parto é uma oportunidade estratégica para o início da contracepção, visando o espaçamento adequado entre gestações. O uso de métodos contraceptivos reversíveis de longa duração (LARC), como os dispositivos intrauterinos (DIU), é encorajado.\n\nAssinale a alternativa que apresenta a recomendação correta sobre a inserção de DIU (cobre ou levonorgestrel) no pós-parto.",
    "options": [
      "A inserção do DIU deve ser evitada antes de 6 semanas pós-parto (período de intervalo), pois o risco de perfuração uterina e expulsão é inaceitavelmente alto durante a involução uterina, devendo-se aguardar o retorno da menstruação.",
      "O uso de DIU medicado com levonorgestrel é contraindicado nas primeiras 6 semanas pós-parto em mulheres que amamentam, devido à passagem do hormônio para o leite materno e potencial prejuízo ao desenvolvimento neonatal.",
      "A inserção pós-placentária do DIU exige necessariamente a realização de uma incisão cesariana, não sendo tecnicamente viável ou segura após um parto vaginal espontâneo devido ao risco de infecção ascendente.",
      "A inserção do DIU pode ser realizada no pós-parto imediato (nos primeiros 10 minutos após a dequitação placentária) ou até 48 horas após o parto, apresentando altas taxas de continuidade e segurança, embora com risco de expulsão ligeiramente maior do que na inserção de intervalo."
    ],
    "correctAnswer": 3,
    "explanation": "O DIU (cobre ou levonorgestrel) pode ser inserido no pós-parto imediato — nos 10 minutos após a dequitação (pós-placentário) — ou até 48 horas após o parto, vaginal ou cesáreo. É seguro e tem boa continuidade, com taxa de expulsão um pouco maior que a inserção de intervalo (após 4–6 semanas).",
    "commentary": "Evitar antes de 6 semanas (A): a OMS só desaconselha a inserção entre 48 horas e 4 semanas; antes de 48 h é categoria 1 (cobre) e não é preciso esperar a menstruação.\n\nDIU-LNG contraindicado na lactação (B): o levonorgestrel em dose baixa não prejudica a amamentação nem o lactente; as diretrizes atuais permitem o uso no pós-parto imediato.\n\nSó na cesariana (C): a inserção pós-placentária pode ser feita após parto vaginal, manualmente ou com pinça.",
    "reference": "OMS – Medical eligibility criteria for contraceptive use, 5ª ed. (2015); Ministério da Saúde – Nota técnica sobre inserção de DIU no pós-parto e pós-abortamento (2018)",
    "tags": [
      "DIU pós-parto",
      "contracepção",
      "LARC",
      "puerpério"
    ],
    "tip": "DIU pós-parto: até 10 min após a placenta ou até 48 h."
  },
  {
    "id": "ipsemg2026-58",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "A Doença Inflamatória Pélvica (DIP) é uma infecção polimicrobiana do trato genital superior que exige tratamento imediato para prevenir sequelas como infertilidade e dor pélvica crônica. O tratamento deve cobrir os principais agentes etiológicos, incluindo Neisseria gonorrhoeae, Chlamydia trachomatis e anaeróbios.\n\nPara o tratamento ambulatorial de pacientes com DIP leve a moderada, o esquema antibiótico recomendado pelas diretrizes brasileiras e pelo CDC (Centers for Disease Control and Prevention) é:",
    "options": [
      "O uso de Ciprofloxacino 500 mg via oral a cada 12 horas por 14 dias em monoterapia é o esquema de escolha, devido à alta sensibilidade do gonococo às quinolonas e sua excelente penetração tecidual no trato reprodutivo.",
      "A Azitromicina 1 g via oral em dose única, repetida após uma semana, associada à Penicilina Benzatina 2,4 milhões UI intramuscular, é suficiente para erradicar os patógenos da DIP e prevenir complicações tardias.",
      "A Doxiciclina 100 mg via oral a cada 12 horas por 7 dias, associada ao Levofloxacino 500 mg via oral uma vez ao dia, constitui o tratamento padrão, dispensando o uso de cobertura anaeróbia em casos leves.",
      "A administração de Ceftriaxone 500 mg intramuscular em dose única, associada à Doxiciclina 100 mg via oral a cada 12 horas por 14 dias e Metronidazol 500 mg via oral a cada 12 horas por 14 dias, oferece cobertura adequada contra gonococo, clamídia e anaeróbios."
    ],
    "correctAnswer": 3,
    "explanation": "Para DIP leve ou moderada em regime ambulatorial, o Ministério da Saúde (PCDT IST) e o CDC recomendam ceftriaxona 500 mg IM dose única + doxiciclina 100 mg VO 12/12 h por 14 dias + metronidazol 500 mg VO 12/12 h por 14 dias, cobrindo gonococo, clamídia e anaeróbios.",
    "commentary": "Ciprofloxacino isolado (A): há alta resistência do gonococo às quinolonas, e não cobre anaeróbios.\n\nAzitromicina + penicilina benzatina (B): esquema inadequado para DIP; a penicilina não cobre gonococo resistente nem anaeróbios.\n\nDoxiciclina 7 dias + levofloxacino (C): a duração é de 14 dias, a quinolona não é a escolha, e anaeróbios devem ser cobertos.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST (2022); CDC – Sexually Transmitted Infections Treatment Guidelines (2021)",
    "tags": [
      "doença inflamatória pélvica",
      "IST",
      "antibioticoterapia",
      "ginecologia"
    ],
    "tip": "DIP ambulatorial: ceftriaxona + doxiciclina + metronidazol."
  },
  {
    "id": "ipsemg2026-59",
    "topography": "11",
    "module": "Ginecologia e Obstetrícia",
    "text": "A puberdade precoce é definida pelo surgimento de caracteres sexuais secundários antes dos 8 anos em meninas. A distinção entre Puberdade Precoce Central (PPC ou dependente de gonadotrofinas) e Periférica (PPP ou independente) é fundamental para o tratamento. O teste de estímulo com GnRH é o padrão-ouro para esse diagnóstico diferencial.\n\nAssinale a alternativa que apresenta o resultado que confirma o diagnóstico de Puberdade Precoce Central.",
    "options": [
      "Uma resposta suprimida de LH (níveis baixos e sem elevação significativa) após o estímulo, com níveis elevados de estradiol, indicando que a fonte de esteroides sexuais é autônoma (ovariana ou adrenal) e independe do comando hipofisário.",
      "Uma resposta puberal do Hormônio Luteinizante (LH), caracterizada por um pico de LH elevado (geralmente > 5 a 8 UI/L) após o estímulo com GnRH, indicando a ativação do eixo hipotálamo-hipófise-gonadal e a perda da inibição pré-puberal.",
      "Uma elevação isolada e predominante do Hormônio Folículo-Estimulante (FSH) com relação LH/FSH menor que 1, característica do padrão pré-puberal, sugerindo que o quadro é apenas uma telarca precoce isolada.",
      "A ausência de resposta tanto de LH quanto de FSH, associada a níveis baixos de estradiol, confirmando que não há puberdade verdadeira, mas sim uma variante normal do crescimento."
    ],
    "correctAnswer": 1,
    "explanation": "No teste de estímulo com GnRH (ou com análogo), pico de LH em nível puberal (em geral > 5 UI/L por métodos ultrassensíveis, ou > 8 UI/L conforme o ensaio) confirma puberdade precoce central: o eixo hipotálamo-hipófise-gônada foi ativado. Relação LH/FSH > 0,6–1 reforça o diagnóstico.",
    "commentary": "LH suprimido com estradiol alto (A): é o padrão da puberdade precoce periférica, com fonte autônoma de esteroides.\n\nPredomínio de FSH (C): é a resposta pré-puberal, vista na telarca precoce isolada.\n\nSem resposta de LH e FSH (D): indica ausência de ativação puberal; não confirma puberdade precoce central.",
    "reference": "SBEM/SBP – Puberdade precoce: diagnóstico e tratamento; Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "puberdade precoce",
      "teste do GnRH",
      "ginecologia infanto-puberal",
      "endocrinologia pediátrica"
    ],
    "tip": "Pico de LH puberal após GnRH = puberdade precoce central."
  },
  {
    "id": "ipsemg2026-60",
    "topography": "15",
    "topic": "Saúde da mulher",
    "module": "Ginecologia e Obstetrícia",
    "text": "O atendimento integral à mulher vítima de violência sexual é uma urgência médica e legal. A equipe de saúde deve proceder com acolhimento, profilaxias e orientações legais. Analise as afirmativas a seguir sobre os protocolos assistenciais e legais vigentes no Brasil.\n\nI. A notificação compulsória do caso à autoridade sanitária (vigilância epidemiológica) é obrigatória para todos os casos de violência sexual atendidos nos serviços de saúde, independentemente da vontade da vítima em realizar o registro policial (Boletim de Ocorrência).\nII. A profilaxia de emergência contra infecções sexualmente transmissíveis não virais não deve incluir cobertura para sífilis, gonorreia e clamídia, sendo desnecessária a administração de antibióticos como Penicilina Benzatina, Ceftriaxone, Azitromicina ou Doxiciclina em situações de exposição de risco.\nIII. A contracepção de emergência com Levonorgestrel 1,5 mg deve ser oferecida a todas as mulheres em idade fértil expostas a risco de gravidez, sendo mais eficaz se administrada nas primeiras 72 horas, agindo pela inibição ou atraso da ovulação, sem efeito abortivo após a implantação.\n\nEstá correto o que se afirma em:",
    "options": [
      "I e III, apenas.",
      "I, II e III.",
      "I e II, apenas.",
      "II e III, apenas."
    ],
    "correctAnswer": 0,
    "explanation": "I correta: a violência sexual é de notificação compulsória (imediata, em até 24 h, à vigilância), independentemente de boletim de ocorrência. III correta: a contracepção de emergência com levonorgestrel 1,5 mg deve ser oferecida até 5 dias, com maior eficácia nas primeiras 72 horas; age inibindo ou atrasando a ovulação e não é abortiva. II falsa: a profilaxia das IST não virais está indicada (penicilina benzatina para sífilis, ceftriaxona para gonorreia, azitromicina para clamídia, metronidazol para tricomoníase).",
    "commentary": "I, II e III (B), I e II (C) e II e III (D): todas incluem a II, que é falsa — a profilaxia de sífilis, gonorreia e clamídia faz parte da norma técnica.",
    "reference": "Ministério da Saúde – Norma Técnica: Prevenção e tratamento dos agravos resultantes da violência sexual contra mulheres e adolescentes (2012); PCDT IST (2022)",
    "tags": [
      "violência sexual",
      "contracepção de emergência",
      "notificação compulsória",
      "profilaxia de IST"
    ],
    "tip": "Violência sexual: notificar, profilaxia de IST e HIV, contracepção de emergência."
  },
  {
    "id": "ipsemg2026-61",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Saúde Coletiva",
    "text": "No controle da Tuberculose, o Tratamento Diretamente Observado (TDO/DOTS) é a estratégia prioritária recomendada pelo Ministério da Saúde e pela OMS.\n\nA implementação correta do TDO na Atenção Básica implica que:",
    "options": [
      "O TDO é indicado exclusivamente para pacientes em situação de rua ou com histórico de abandono prévio, não sendo necessário para pacientes com residência fixa e bom suporte familiar.",
      "O medicamento deve ser ingerido pelo paciente sob a supervisão de um profissional de saúde ou pessoa capacitada (como o ACS), em pelo menos 3 observações semanais na fase de ataque e 1 na fase de manutenção, ou conforme protocolo local, para garantir a adesão e prevenir resistência.",
      "O paciente deve ficar internado compulsoriamente durante os primeiros 2 meses de tratamento (fase intensiva) para garantir a toma da medicação e o isolamento respiratório, recebendo alta apenas na fase de manutenção.",
      "A medicação deve ser entregue mensalmente ao paciente na farmácia da unidade, e a supervisão ocorre apenas por meio da contagem de comprimidos restantes na cartela durante a consulta médica de retorno."
    ],
    "correctAnswer": 1,
    "explanation": "No Tratamento Diretamente Observado, a tomada do medicamento é supervisionada por profissional de saúde ou pessoa capacitada (por exemplo, o ACS). O Ministério da Saúde recomenda supervisão diária de segunda a sexta-feira; o mínimo para considerar TDO é de 3 observações semanais na fase intensiva (24 doses) e 2 por semana na manutenção. A estratégia é para todos os pacientes, não só os de risco.",
    "commentary": "Só para população de rua ou abandono (A): o TDO é recomendado para todos os casos.\n\nInternação compulsória (C): o TDO é ambulatorial; a internação tem indicações clínicas ou sociais específicas.\n\nEntrega mensal com contagem de comprimidos (D): isso não é observação direta da tomada.",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. (2019)",
    "tags": [
      "tuberculose",
      "tratamento diretamente observado",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "TDO = alguém vê o paciente engolir o remédio."
  },
  {
    "id": "ipsemg2026-62",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Um médico de família atende um paciente assintomático de 35 anos, sem fatores de risco cardiovascular, que solicita um \"check-up\" completo, incluindo teste ergométrico e dosagem de PSA. O médico, baseando-se em evidências científicas que demonstram que o rastreamento nessas condições pode gerar falsos-positivos, ansiedade e procedimentos invasivos desnecessários, opta por não solicitar os exames e explica os motivos ao paciente.\n\nEssa conduta médica exemplifica a aplicação do conceito de:",
    "options": [
      "Prevenção primária, pois atua na fase pré-patogênica evitando o surgimento de fatores de risco através da educação em saúde.",
      "Prevenção secundária, ao evitar a realização de exames diagnósticos precoces que não alterariam o prognóstico da doença em fase inicial.",
      "Prevenção quaternária, que visa identificar e evitar intervenções médicas excessivas ou desnecessárias que possam causar danos iatrogênicos ao paciente.",
      "Prevenção primordial, que foca na eliminação de padrões de vida sociais, econômicos e culturais que contribuem para elevar o risco de doenças."
    ],
    "correctAnswer": 2,
    "explanation": "Evitar exames ou tratamentos desnecessários, que não trazem benefício e podem causar danos (falsos-positivos, ansiedade, procedimentos invasivos), é prevenção quaternária (conceito de Marc Jamoulle). O teste ergométrico e o PSA de rotina em homem assintomático de 35 anos sem fatores de risco não são recomendados.",
    "commentary": "Prevenção primária (A): atua antes da doença, sobre fatores de risco (por exemplo, vacinas, educação em saúde).\n\nPrevenção secundária (B): é o diagnóstico precoce e o rastreamento — exatamente o que o médico evitou por ser excessivo.\n\nPrevenção primordial (D): age sobre determinantes sociais para impedir o surgimento dos próprios fatores de risco.",
    "reference": "Jamoulle M. – Quaternary prevention (1986); Ministério da Saúde – Cadernos de Atenção Primária nº 29: Rastreamento (2010)",
    "tags": [
      "prevenção quaternária",
      "níveis de prevenção",
      "rastreamento",
      "medicina de família"
    ],
    "tip": "Proteger o paciente do excesso de medicina = prevenção quaternária."
  },
  {
    "id": "ipsemg2026-63",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Carta de Ottawa (1986) é um documento fundante para a Promoção da Saúde moderna, definindo-a como o processo de capacitação da comunidade para atuar na melhoria da sua qualidade de vida e saúde.\n\nDentre os cinco campos de ação propostos pela Carta, a \"criação de ambientes favoráveis à saúde\" implica:",
    "options": [
      "A reorientação dos serviços de saúde para que estes priorizem a alta complexidade tecnológica, garantindo a cura das doenças resultantes da degradação ambiental.",
      "O reforço da ação comunitária por meio da distribuição passiva de recursos financeiros para que a população adquira bens de consumo que promovam bem-estar.",
      "A mediação entre interesses conflitantes na sociedade para garantir que as condições de trabalho, lazer e moradia sejam fontes de saúde e não de doença, protegendo os recursos naturais.",
      "O desenvolvimento de habilidades pessoais através da educação em saúde, focando exclusivamente na mudança de comportamento individual para a cessação do tabagismo e sedentarismo."
    ],
    "correctAnswer": 2,
    "explanation": "A Carta de Ottawa tem cinco campos de ação: políticas públicas saudáveis, ambientes favoráveis, reforço da ação comunitária, desenvolvimento de habilidades pessoais e reorientação dos serviços. Criar ambientes favoráveis significa fazer com que trabalho, lazer e moradia sejam fontes de saúde, protegendo os recursos naturais e mediando interesses conflitantes na sociedade.",
    "commentary": "Reorientar para alta complexidade (A): a reorientação dos serviços proposta em Ottawa é para além do modelo curativo, rumo à promoção.\n\nDistribuição passiva de recursos (B): reforço da ação comunitária é empoderamento e participação, não distribuição passiva.\n\nHabilidades pessoais com foco exclusivamente individual (D): é outro campo de ação e não se restringe à mudança de comportamento individual.",
    "reference": "OMS – Carta de Ottawa para a Promoção da Saúde (1986)",
    "tags": [
      "promoção da saúde",
      "saúde coletiva"
    ],
    "tip": "Ottawa: 5 campos — políticas, ambientes, comunidade, habilidades, serviços."
  },
  {
    "id": "ipsemg2026-64",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O princípio da Justiça (ou Equidade) na Bioética, quando aplicado à Saúde Coletiva, difere da ética clínica individual por focar na distribuição de recursos escassos. A teoria utilitarista e a teoria igualitária oferecem perspectivas distintas para dilemas de alocação de recursos.\n\nNo contexto do SUS, a equidade se manifesta na prática de:",
    "options": [
      "Priorizar o investimento em tecnologias que beneficiem o maior número possível de pessoas com o menor custo (maximização da utilidade), mesmo que isso signifique desassistir minorias com doenças raras e custosas.",
      "Garantir exatamente o mesmo pacote de serviços e o mesmo per capita financeiro para todos os cidadãos, independentemente de sua condição social ou gravidade da doença, assegurando a igualdade aritmética.",
      "Alocar mais recursos e oferecer atendimento prioritário aos grupos populacionais mais vulneráveis e com maiores necessidades de saúde, tratando desigualmente os desiguais (\"discriminação positiva\").",
      "Respeitar a autonomia do mercado, permitindo que o acesso aos serviços de saúde seja regulado pela capacidade de pagamento individual, cabendo ao Estado apenas a regulação da qualidade dos serviços."
    ],
    "correctAnswer": 2,
    "explanation": "Equidade é tratar desigualmente os desiguais: alocar mais recursos e priorizar quem tem maior necessidade ou vulnerabilidade (discriminação positiva). É um dos princípios doutrinários do SUS, ao lado da universalidade e da integralidade.",
    "commentary": "Maximizar a utilidade (A): é a visão utilitarista, que pode desassistir minorias — não é a equidade.\n\nMesmo pacote para todos (B): é igualdade aritmética, que ignora necessidades diferentes.\n\nRegulação pelo mercado (D): contraria a saúde como direito e o caráter universal do SUS.",
    "reference": "Lei nº 8.080/1990; Paim – O que é o SUS (2015)",
    "tags": [
      "equidade",
      "princípios do SUS",
      "bioética",
      "SUS"
    ],
    "tip": "Equidade = mais para quem precisa mais."
  },
  {
    "id": "ipsemg2026-65",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Política Nacional de Atenção Básica (PNAB) define os atributos essenciais e derivados da Atenção Primária à Saúde (APS). A longitudinalidade do cuidado (ou vínculo longitudinal) é um atributo central que se diferencia da continuidade do cuidado.\n\nA aplicação correta do conceito de longitudinalidade na prática da Estratégia Saúde da Família (eSF) ocorre quando:",
    "options": [
      "A equipe de saúde assume a responsabilidade pelo acompanhamento do paciente ao longo do tempo, independentemente da presença ou ausência de doença, criando uma relação terapêutica de confiança e referência contínua.",
      "O paciente é atendido pelo mesmo médico especialista focal sempre que apresenta a agudização de uma doença crônica específica, garantindo a coerência do tratamento farmacológico.",
      "A unidade de saúde garante o atendimento de demanda espontânea no mesmo dia, assegurando o acesso imediato (primeiro contato) a todos os usuários que procuram o serviço.",
      "O sistema de prontuário eletrônico permite que o médico da Unidade de Pronto Atendimento (UPA) visualize as informações registradas pela equipe da UBS, garantindo a sequência das informações clínicas."
    ],
    "correctAnswer": 0,
    "explanation": "Longitudinalidade (Starfield) é a relação de cuidado ao longo do tempo entre a equipe e a pessoa, independentemente da presença de doença: a equipe é a fonte regular de atenção e cria vínculo de confiança. Difere da continuidade, que é a sequência de atendimentos ou de informações sobre um problema.",
    "commentary": "Mesmo especialista focal nas agudizações (B): é continuidade de um problema, não vínculo da equipe de APS com a pessoa.\n\nDemanda espontânea no mesmo dia (C): corresponde ao acesso de primeiro contato.\n\nProntuário compartilhado com a UPA (D): é coordenação do cuidado e continuidade informacional.",
    "reference": "Starfield B. – Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia (2002); Ministério da Saúde – PNAB (2017)",
    "tags": [
      "longitudinalidade",
      "atributos da APS",
      "atenção primária",
      "estratégia saúde da família"
    ],
    "tip": "Longitudinalidade = vínculo da equipe com a pessoa ao longo da vida."
  },
  {
    "id": "ipsemg2026-66",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A Educação Permanente em Saúde (EPS) é uma estratégia político-pedagógica adotada pelo SUS para a formação e desenvolvimento dos trabalhadores.\n\nDiferentemente da Educação Continuada tradicional, a EPS baseia-se na:",
    "options": [
      "Realização de cursos de pós-graduação lato sensu (especialização) fora do ambiente de trabalho, visando a obtenção de certificação individual para progressão na carreira do servidor.",
      "Aplicação de provas e testes de conhecimento periódicos para avaliar a competência técnica dos profissionais e punir aqueles que não atingem a pontuação mínima exigida.",
      "Transmissão vertical de conhecimentos técnicos atualizados, realizada geralmente em salas de aula ou auditórios, por especialistas externos que ensinam os protocolos mais recentes aos trabalhadores.",
      "Aprendizagem significativa, que utiliza os problemas e desafios do cotidiano do trabalho (a realidade do serviço) como matéria-prima para a reflexão, a discussão em equipe e a transformação das práticas."
    ],
    "correctAnswer": 3,
    "explanation": "A Educação Permanente em Saúde (Portaria GM/MS nº 198/2004 e 1.996/2007) se baseia na aprendizagem significativa: problemas do cotidiano do trabalho viram matéria de reflexão e discussão em equipe, buscando transformar as práticas e a organização do serviço.",
    "commentary": "Pós-graduação fora do trabalho (A): é educação formal com foco individual, não a EPS.\n\nProvas punitivas (B): não fazem parte da proposta pedagógica da EPS.\n\nTransmissão vertical em sala de aula (C): é o modelo da educação continuada tradicional, que a EPS se propõe a superar.",
    "reference": "Ministério da Saúde – Política Nacional de Educação Permanente em Saúde (Portaria GM/MS nº 1.996/2007)",
    "tags": [
      "educação permanente em saúde",
      "SUS",
      "gestão em saúde"
    ],
    "tip": "EPS: aprende-se a partir dos problemas do próprio trabalho."
  },
  {
    "id": "ipsemg2026-67",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Medicina Preventiva e Social distingue-se da prática clínica tradicional ao deslocar o foco do indivíduo doente para as coletividades e os fatores de risco, incorporando conhecimentos das ciências sociais. No contexto da história natural da doença, o modelo de Leavell e Clark estrutura as ações preventivas em níveis.\n\nA aplicação correta desse conceito em uma estratégia de saúde pública para doenças crônicas não transmissíveis, considerando o período pré-patogênico, envolve:",
    "options": [
      "O rastreamento populacional por meio de exames de mamografia e citopatológico, visando o diagnóstico precoce e o tratamento imediato para limitar a incapacidade.",
      "A reabilitação física e psicológica de pacientes que sofreram eventos cardiovasculares, buscando a reintegração social e a prevenção de novos eventos agudos.",
      "A administração de quimioprofilaxia em grupos de alto risco genético, focando na proteção específica contra o desenvolvimento de neoplasias em indivíduos suscetíveis.",
      "A implementação de políticas intersetoriais de promoção da saúde, como a regulação da propaganda de alimentos ultraprocessados e incentivo à atividade física, atuando sobre os determinantes sociais antes da instalação da doença."
    ],
    "correctAnswer": 3,
    "explanation": "No modelo de Leavell e Clark, o período pré-patogênico corresponde à prevenção primária (promoção da saúde e proteção específica). Políticas intersetoriais como regular a propaganda de ultraprocessados e estimular atividade física atuam sobre determinantes antes da instalação da doença — promoção da saúde.",
    "commentary": "Rastreamento com mamografia e citologia (A): é prevenção secundária (período patogênico, diagnóstico precoce).\n\nReabilitação após evento cardiovascular (B): é prevenção terciária.\n\nQuimioprofilaxia em alto risco genético (C): é proteção específica (prevenção primária), mas dirigida a um grupo de alto risco, não a política populacional sobre determinantes — a alternativa D descreve melhor a ação pedida.",
    "reference": "Leavell & Clark – Medicina Preventiva (1976); Rouquayrol – Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "história natural da doença",
      "níveis de prevenção",
      "promoção da saúde",
      "doenças crônicas não transmissíveis"
    ],
    "tip": "Pré-patogênico = promoção + proteção específica."
  },
  {
    "id": "ipsemg2026-68",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Um grupo de pesquisadores deseja investigar a associação entre a exposição crônica a agrotóxicos e o desenvolvimento de linfoma não-Hodgkin.\n\nComo a doença é rara na população geral e tem um longo período de latência, o desenho de estudo observacional mais eficiente (custo-benefício e tempo) para testar essa hipótese é:",
    "options": [
      "O estudo de coorte prospectivo, que seleciona indivíduos expostos e não expostos a agrotóxicos e os acompanha ao longo de décadas para verificar a incidência de linfoma.",
      "O estudo de caso-controle, que parte de indivíduos com a doença (casos) e sem a doença (controles) para investigar a exposição prévia aos agrotóxicos no passado.",
      "O estudo transversal, que avalia simultaneamente a exposição a agrotóxicos e a presença de linfoma em uma amostra representativa da população em um único momento.",
      "O ensaio clínico randomizado, que aloca aleatoriamente trabalhadores para grupos com e sem exposição a agrotóxicos e monitora o surgimento da doença."
    ],
    "correctAnswer": 1,
    "explanation": "Para doença rara e de longa latência, o desenho mais eficiente é o caso-controle: parte de doentes (casos) e não doentes (controles) e investiga retrospectivamente a exposição. É rápido e barato, e a medida de associação é a razão de chances (odds ratio).",
    "commentary": "Coorte prospectiva (A): exigiria acompanhar muitos expostos por décadas para observar poucos casos — cara e demorada para doença rara.\n\nTransversal (C): mede exposição e doença ao mesmo tempo, não estabelece temporalidade e capta poucos casos de doença rara.",
    "reference": "Gordis – Epidemiologia, 5ª ed.; Medronho – Epidemiologia, 2ª ed.",
    "tags": [
      "estudo caso-controle",
      "desenhos de estudo",
      "epidemiologia"
    ],
    "tip": "Doença rara ou de latência longa = caso-controle."
  },
  {
    "id": "ipsemg2026-69",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A Curva de Nelson Moraes é uma representação gráfica da mortalidade proporcional por grupos de idade, utilizada para avaliar o nível de saúde de uma população.\n\nUma curva com formato em \"J\" ou \"Jota invertido\" (alta mortalidade em idosos e baixa nos demais grupos) indica:",
    "options": [
      "Um nível de saúde regular, onde ainda existe uma mortalidade infantil significativa, mas a mortalidade de adultos jovens já foi reduzida por ações de saúde pública.",
      "Um nível de saúde muito baixo, típico de regiões subdesenvolvidas, onde a mortalidade é alta nas faixas etárias mais jovens devido a doenças infecciosas e carências nutricionais.",
      "Um nível de saúde elevado, característico de países desenvolvidos, onde a mortalidade infantil e de adultos jovens foi controlada, predominando os óbitos na população geriátrica (acima de 50 anos).",
      "Uma transição epidemiológica incompleta, com dupla carga de doenças, mantendo alta mortalidade por causas externas em jovens e doenças crônicas em idosos."
    ],
    "correctAnswer": 2,
    "explanation": "A curva de Nelson de Moraes distribui a mortalidade proporcional em cinco faixas (< 1 ano, 1–4, 5–19, 20–49 e ≥ 50 anos). O formato em 'J' (concentração dos óbitos em ≥ 50 anos, com poucas mortes nas faixas jovens) indica nível de saúde elevado, típico de países desenvolvidos.",
    "commentary": "Nível regular (A): corresponde à curva em 'U', com mortalidade infantil ainda significativa.\n\nNível muito baixo (B): é a curva em 'N' (ou L invertido), com muitos óbitos em menores de 5 anos.\n\nTransição incompleta (D): a curva não foi descrita para mostrar a dupla carga por causas; o 'J' representa o melhor nível de saúde.",
    "reference": "Rouquayrol – Epidemiologia & Saúde, 8ª ed.; Medronho – Epidemiologia, 2ª ed.",
    "tags": [
      "curva de Nelson de Moraes",
      "mortalidade proporcional",
      "indicadores de saúde",
      "epidemiologia"
    ],
    "tip": "Nelson de Moraes: N muito baixo, L baixo, U regular, J elevado."
  },
  {
    "id": "ipsemg2026-70",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em um ensaio clínico randomizado que testou a eficácia de uma nova vacina, o Risco Relativo (RR) de adoecer no grupo vacinado em comparação com o grupo placebo foi de 0,40, com um Intervalo de Confiança de 95% (IC95%) de 0,30 a 0,55.\n\nA interpretação correta desses resultados estatísticos é:",
    "options": [
      "A vacina é um fator de proteção, reduzindo em 60% o risco de adoecer, e o resultado é estatisticamente significativo, pois o intervalo de confiança não inclui o valor 1.",
      "Não há diferença estatística entre os grupos, pois o risco relativo é menor que 1, indicando que a incidência foi menor no grupo vacinado, mas sem relevância clínica.",
      "A vacina reduz o risco de adoecer em 40%, mas o resultado pode ser fruto do acaso, uma vez que o intervalo de confiança está abaixo de 1.",
      "A vacina é um fator de risco, aumentando o risco de adoecer em 0,4 vezes, e o resultado não é significativo, pois o intervalo de confiança é estreito."
    ],
    "correctAnswer": 0,
    "explanation": "RR = 0,40 significa que o vacinado tem 40% do risco do não vacinado: redução relativa do risco (eficácia) de 1 − 0,40 = 60%. Como o IC95% (0,30–0,55) não inclui o 1, a diferença é estatisticamente significativa.",
    "commentary": "Sem diferença (B): o IC não cruza o 1, então há diferença significativa.\n\nRedução de 40% por acaso (C): a redução é de 60%; o IC inteiramente abaixo de 1 indica significância, não acaso.\n\nFator de risco (D): RR < 1 indica proteção, e a largura do IC não define a significância — o que importa é conter ou não o 1.",
    "reference": "Gordis – Epidemiologia, 5ª ed.; Fletcher – Epidemiologia Clínica, 5ª ed.",
    "tags": [
      "risco relativo",
      "intervalo de confiança",
      "eficácia vacinal",
      "epidemiologia"
    ],
    "tip": "Eficácia = 1 − RR; IC sem o 1 = significativo."
  },
  {
    "id": "ipsemg2026-71",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A Rede de Atenção Psicossocial (RAPS), instituída pela Portaria nº 3.088/2011, organiza o cuidado em saúde mental no SUS. Dentro da RAPS, os Centros de Atenção Psicossocial (CAPS) operam em diferentes modalidades.\n\nO CAPS III diferencia-se das demais modalidades (CAPS I e II) fundamentalmente por:",
    "options": [
      "Estar localizado obrigatoriamente dentro de hospitais gerais, servindo como unidade de ligação entre a emergência e a enfermaria psiquiátrica.",
      "Atender exclusivamente usuários com transtornos decorrentes do uso de álcool e outras drogas, possuindo equipe especializada em toxicologia e redução de danos.",
      "Funcionar 24 horas por dia, todos os dias da semana, oferecendo acolhimento noturno e retaguarda clínica para pacientes em crise, evitando internações em hospitais psiquiátricos.",
      "Realizar apenas atendimentos ambulatoriais individuais com psiquiatras e psicólogos, não oferecendo oficinas terapêuticas ou grupos, focando na estabilização medicamentosa."
    ],
    "correctAnswer": 2,
    "explanation": "O CAPS III funciona 24 horas, todos os dias, inclusive feriados, com acolhimento noturno (leitos de retaguarda) para usuários em crise, atendendo municípios ou regiões com mais de 150 mil habitantes. É uma alternativa à internação psiquiátrica.",
    "commentary": "Dentro de hospital geral (A): o CAPS é serviço comunitário, não hospitalar; leitos em hospital geral são outro componente da RAPS.\n\nSó álcool e drogas (B): é a função do CAPS AD (que também tem modalidade III).\n\nSó ambulatorial sem oficinas (D): todos os CAPS oferecem atendimento multiprofissional, grupos e oficinas terapêuticas.",
    "reference": "Ministério da Saúde – Portaria nº 3.088/2011 (Rede de Atenção Psicossocial)",
    "tags": [
      "RAPS",
      "CAPS",
      "saúde mental",
      "SUS"
    ],
    "tip": "CAPS III = 24 horas com acolhimento noturno."
  },
  {
    "id": "ipsemg2026-72",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "O Levantamento Rápido de Índices para Aedes aegypti (LIRAa) é uma metodologia utilizada para monitorar a infestação predial pelo vetor da Dengue, Zika e Chikungunya.\n\nPara um município ser classificado como em situação de \"Risco de Surto\", o Índice de Infestação Predial (IIP) deve ser:",
    "options": [
      "Entre 1% e 3,9%, indicando uma situação de alerta, onde há condições favoráveis para o início da transmissão, mas ainda passível de controle focal.",
      "Superior a 3,9%, indicando que a cada 100 imóveis pesquisados, 4 ou mais apresentam focos do mosquito.",
      "Superior a 10%, pois a transmissão sustentada de arboviroses só ocorre quando a densidade vetorial atinge níveis extremamente elevados.",
      "Inferior a 1%, indicando que a infestação está controlada e o risco de transmissão viral é desprezível."
    ],
    "correctAnswer": 1,
    "explanation": "Pelo LIRAa, o Índice de Infestação Predial (imóveis com larvas de Aedes aegypti a cada 100 pesquisados) classifica o município em: satisfatório (< 1%), alerta (1% a 3,9%) e risco de surto (> 3,9%).",
    "commentary": "Entre 1% e 3,9% (A): é a situação de alerta.\n\nSuperior a 10% (C): não é o ponto de corte; a transmissão pode ocorrer com índices bem menores.\n\nInferior a 1% (D): é a situação satisfatória.",
    "reference": "Ministério da Saúde – Levantamento Rápido de Índices para Aedes aegypti (LIRAa) – manual (2013)",
    "tags": [
      "LIRAa",
      "dengue",
      "vigilância epidemiológica"
    ],
    "tip": "LIRAa: < 1% satisfatório; 1–3,9% alerta; > 3,9% risco de surto."
  },
  {
    "id": "ipsemg2026-73",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "A Vigilância Epidemiológica utiliza diferentes fontes de dados e critérios para desencadear ações de controle. Sobre a notificação compulsória de doenças, agravos e eventos de saúde pública, analise as afirmativas a seguir.\n\nI. A notificação compulsória imediata (realizada em até 24 horas) é obrigatória para doenças que apresentam alto potencial de disseminação, risco de gravidade ou que exigem medidas de controle urgentes, como o Sarampo e a Doença Meningocócica.\nII. A ausência de casos de doenças de notificação compulsória na unidade de saúde durante a semana epidemiológica dispensa o envio da ficha de notificação, devendo-se reportar apenas quando houver casos positivos.\nIII. A notificação pode ser realizada por qualquer cidadão, mas é obrigatória para médicos e outros profissionais de saúde no exercício da profissão, bem como para os responsáveis por estabelecimentos de saúde públicos ou privados.\n\nEstá correto o que se afirma em:",
    "options": [
      "I e III apenas.",
      "I apenas.",
      "II e III apenas.",
      "I, II e III."
    ],
    "correctAnswer": 0,
    "explanation": "I correta: notificação imediata (até 24 horas) para agravos de alto potencial de disseminação ou gravidade, como sarampo e doença meningocócica. III correta: qualquer cidadão pode notificar, mas a notificação é obrigatória para médicos, outros profissionais de saúde e responsáveis por estabelecimentos de saúde e ensino (Lei 6.259/1975 e Portaria de Consolidação nº 4/2017). II falsa: a ausência de casos também deve ser informada — é a notificação negativa semanal.",
    "commentary": "I apenas (B): exclui a III, que está correta.\n\nII e III (C) e I, II e III (D): incluem a II, que é falsa — a notificação negativa é obrigatória.",
    "reference": "Ministério da Saúde – Portaria de Consolidação nº 4/2017 (Anexo 1 do Anexo V); Guia de Vigilância em Saúde (2023)",
    "tags": [
      "notificação compulsória",
      "notificação negativa",
      "vigilância epidemiológica"
    ],
    "tip": "Sem casos? Notifique assim mesmo: notificação negativa."
  },
  {
    "id": "ipsemg2026-74",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O Decreto nº 7.508, de 28 de junho de 2011, regulamenta a Lei nº 8.080/1990 e dispõe sobre a organização do SUS, o planejamento da saúde, a assistência à saúde e a articulação interfederativa. Acerca deste decreto, registre V, para as afirmativas verdadeiras, e F, para as falsas:\n\n( ) As Regiões de Saúde são espaços geográficos contínuos constituídos por agrupamentos de municípios limítrofes, delimitados com a finalidade de integrar a organização, o planejamento e a execução de ações e serviços de saúde.\n( ) O Mapa da Saúde é a descrição geográfica da distribuição de recursos humanos e de ações e serviços de saúde ofertados pelo SUS e pela iniciativa privada, considerando a capacidade instalada existente, os investimentos e o desempenho aferido.\n( ) O Contrato Organizativo da Ação Pública da Saúde (COAP) é um instrumento voluntário e facultativo, utilizado apenas quando os municípios desejam compartilhar a gestão de hospitais universitários, não sendo obrigatório para a constituição da Região de Saúde.\n( ) Para ser instituída, a Região de Saúde deve conter, no mínimo, ações e serviços de atenção primária, urgência e emergência, atenção psicossocial, atenção ambulatorial especializada e hospitalar e vigilância em saúde.\n\nApós análise, assinale a alternativa que apresenta a sequência correta dos itens acima, de cima para baixo:",
    "options": [
      "V, F, V, F.",
      "V, V, F, V.",
      "F, V, F, V.",
      "V, V, V, F."
    ],
    "correctAnswer": 2,
    "explanation": "O gabarito oficial é F, V, F, V (letra C). A banca considerou falsa a definição de Região de Saúde por omitir que sua delimitação se baseia em identidades culturais, econômicas e sociais e em redes de comunicação e transporte compartilhadas. O Mapa da Saúde está corretamente definido (V). O COAP não é instrumento facultativo restrito a hospitais universitários: é o acordo entre os entes federativos que organiza a rede na Região de Saúde (F). A Região de Saúde deve ter, no mínimo, atenção primária, urgência e emergência, atenção psicossocial, atenção ambulatorial especializada e hospitalar e vigilância em saúde (V).",
    "commentary": "V, F, V, F (A): nega o Mapa da Saúde e os serviços mínimos, que estão corretos, e aceita o erro sobre o COAP.\n\nV, V, F, V (B): coincide com o gabarito exceto no primeiro item. Atenção: o primeiro item reproduz quase literalmente o Art. 2º, I, do Decreto (\"espaço geográfico contínuo constituído por agrupamentos de Municípios limítrofes\"); omitir parte da definição não a torna falsa, de modo que a sequência V, V, F, V também é defensável.\n\nV, V, V, F (D): aceita o erro sobre o COAP e nega os serviços mínimos do Art. 5º.",
    "reference": "Decreto nº 7.508, de 28 de junho de 2011",
    "tags": [
      "regiões de saúde",
      "COAP",
      "SUS",
      "legislação do SUS"
    ],
    "tip": "Região de Saúde mínima: APS, urgência, psicossocial, especializada/hospitalar e vigilância.",
    "alert": "Gabarito oficial discutível: o 1º item copia a definição do Decreto 7.508 (Art. 2º, I). A letra B (V, V, F, V) também é aceita aqui.",
    "alsoAccepted": [
      1
    ]
  },
  {
    "id": "ipsemg2026-75",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "O modelo de determinação social da saúde de Dahlgren e Whitehead organiza os determinantes em camadas concêntricas.\n\nNa camada mais externa, que exerce influência sobre todas as demais camadas (estilo de vida, redes sociais, condições de vida e trabalho), encontram-se:",
    "options": [
      "As condições socioeconômicas, culturais e ambientais gerais, que incluem macrodeterminantes como o mercado de trabalho, a globalização e as políticas de proteção social.",
      "Os estilos de vida individuais, pois as escolhas pessoais (fumar, beber, sedentarismo) são, em última análise, a causa raiz das doenças na sociedade moderna.",
      "Os fatores hereditários e genéticos, que são a base biológica imutável sobre a qual os fatores sociais atuam.",
      "As redes sociais e comunitárias, que representam o capital social e o apoio que o indivíduo recebe da família e da vizinhança."
    ],
    "correctAnswer": 0,
    "explanation": "No modelo de Dahlgren e Whitehead, as camadas vão do indivíduo (idade, sexo, fatores hereditários) ao estilo de vida, às redes sociais e comunitárias, às condições de vida e trabalho e, na camada mais externa, aos macrodeterminantes: condições socioeconômicas, culturais e ambientais gerais, que influenciam todas as demais.",
    "commentary": "Estilos de vida (B): ficam numa camada próxima ao indivíduo e são condicionados pelos determinantes mais amplos.\n\nFatores hereditários (C): ficam no centro do modelo, não na camada externa.\n\nRedes sociais (D): formam uma camada intermediária.",
    "reference": "Dahlgren & Whitehead (1991); Comissão Nacional sobre Determinantes Sociais da Saúde – As causas sociais das iniquidades em saúde no Brasil (2008)",
    "tags": [
      "determinantes sociais da saúde",
      "modelo de Dahlgren e Whitehead",
      "saúde coletiva"
    ],
    "tip": "Centro: indivíduo. Borda: macrodeterminantes socioeconômicos, culturais e ambientais."
  },
  {
    "id": "ipsemg2026-76",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Em um estudo epidemiológico para avaliar a velocidade de disseminação de uma nova variante viral em uma comunidade fechada, os pesquisadores optaram por calcular a taxa de incidência, considerando que os indivíduos entraram no estudo em momentos diferentes e alguns foram perdidos de seguimento.\n\nA medida adequada para estimar a força de morbidade neste cenário dinâmico é:",
    "options": [
      "A incidência acumulada, calculada dividindo-se o número de casos novos pela população total no início do período, assumindo que todos permaneceram sob risco durante todo o tempo do estudo.",
      "A densidade de incidência, calculada dividindo-se o número de casos novos pela soma dos períodos de tempo que cada indivíduo permaneceu livre da doença e sob observação (pessoas-tempo).",
      "A prevalência pontual, calculada pelo número total de casos (novos e antigos) existentes em um momento específico, dividido pela população total nesse mesmo momento.",
      "O risco atribuível, calculado subtraindo-se a incidência nos expostos da incidência nos não expostos, para determinar o excesso de risco associado à exposição viral."
    ],
    "correctAnswer": 1,
    "explanation": "Quando os participantes entram em momentos diferentes e há perdas de seguimento (coorte dinâmica), a medida adequada é a densidade de incidência (taxa de incidência): casos novos divididos pela soma de pessoas-tempo sob risco.",
    "commentary": "Incidência acumulada (A): pressupõe coorte fechada, com todos observados pelo período inteiro.\n\nPrevalência pontual (C): mede casos existentes num momento, não a velocidade de surgimento de casos novos.\n\nRisco atribuível (D): é medida de impacto da exposição, não de ocorrência.",
    "reference": "Gordis – Epidemiologia, 5ª ed.; Medronho – Epidemiologia, 2ª ed.",
    "tags": [
      "densidade de incidência",
      "pessoas-tempo",
      "medidas de frequência",
      "epidemiologia"
    ],
    "tip": "Entradas e saídas diferentes = pessoas-tempo = densidade de incidência."
  },
  {
    "id": "ipsemg2026-77",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O Planejamento Estratégico Situacional (PES), proposto por Carlos Matus, contrapõe-se ao planejamento normativo tradicional ao reconhecer que o planejador não detém o controle de todas as variáveis e que existem outros atores sociais com poder de influência. O PES estrutura-se em quatro \"momentos\" que não seguem uma ordem linear rígida, mas interagem continuamente.\n\nO momento em que se desenha o \"cenário objetivo\" (a imagem-objetivo), analisa-se a viabilidade política das ações e constroem-se estratégias para vencer as resistências é denominado:",
    "options": [
      "Momento Normativo.",
      "Momento Estratégico.",
      "Momento Tático-Operacional.",
      "Momento Explicativo."
    ],
    "correctAnswer": 1,
    "explanation": "No Planejamento Estratégico Situacional de Matus, os quatro momentos são: explicativo (o que é — identificação e explicação dos problemas), normativo (o que deve ser — desenho do plano e das operações), estratégico (o que pode ser — análise de viabilidade política e construção de estratégias para vencer resistências) e tático-operacional (o fazer). A questão descreve o momento estratégico.",
    "commentary": "Normativo (A): é o desenho do plano (o 'deve ser'); a análise de viabilidade com os outros atores é do momento estratégico.\n\nTático-operacional (C): é a execução e o ajuste contínuo do plano.\n\nExplicativo (D): é a seleção e explicação dos problemas (árvore de problemas, nós críticos).",
    "reference": "Matus C. – Política, Planejamento e Governo (1993); Teixeira CF – Planejamento em Saúde (2010)",
    "tags": [
      "planejamento estratégico situacional",
      "gestão em saúde"
    ],
    "tip": "Explicativo (foi/é), normativo (deve ser), estratégico (pode ser), tático (fazer)."
  },
  {
    "id": "ipsemg2026-78",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Um trabalhador de uma indústria de jateamento de areia apresenta quadro de dispneia progressiva e tosse seca. A radiografia de tórax evidencia opacidades nodulares nos campos superiores dos pulmões e linfonodos com calcificação em \"casca de ovo\".\n\nConsiderando a classificação de Schilling para as doenças relacionadas ao trabalho, essa condição (Silicose) enquadra-se no:",
    "options": [
      "Grupo IV: Doenças que não guardam relação direta com o trabalho, mas cujas sequelas dificultam a reinserção profissional.",
      "Grupo III: Doenças em que o trabalho é provocador de um distúrbio latente ou agravador de doença já estabelecida, como na asma brônquica preexistente.",
      "Grupo II: Doenças em que o trabalho pode ser um fator de risco contributivo, mas não necessário, como na Hipertensão Arterial e nas Doenças Musculoesqueléticas.",
      "Grupo I: Doenças em que o trabalho é causa necessária, tipificadas pelas doenças profissionais stricto sensu."
    ],
    "correctAnswer": 3,
    "explanation": "Na classificação de Schilling, o grupo I reúne as doenças em que o trabalho é causa necessária (doenças profissionais típicas), como silicose, asbestose e intoxicação por chumbo. A silicose do jateador de areia, com nódulos em lobos superiores e calcificação em 'casca de ovo', é o exemplo clássico.",
    "commentary": "Grupo IV (A): não existe na classificação de Schilling, que tem três grupos.\n\nGrupo III (B): trabalho como provocador de distúrbio latente ou agravador de doença preexistente (por exemplo, asma, dermatite).\n\nGrupo II (C): trabalho como fator contributivo, não necessário (por exemplo, hipertensão, doença coronariana, LER/DORT).",
    "reference": "Ministério da Saúde – Doenças relacionadas ao trabalho: manual de procedimentos para os serviços de saúde (2001)",
    "tags": [
      "classificação de Schilling",
      "silicose",
      "saúde do trabalhador",
      "pneumoconiose"
    ],
    "tip": "Schilling I = sem o trabalho, não haveria a doença."
  },
  {
    "id": "ipsemg2026-79",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A evolução da Medicina Preventiva passou por diversas fases, desde o higienismo até a \"Nova Saúde Pública\". O Relatório Lalonde (1974) foi um marco ao propor o conceito de \"Campo da Saúde\", que expandiu a compreensão sobre os fatores que influenciam a saúde para além da assistência médica.\n\nSegundo esse relatório, os componentes do Campo da Saúde que possuem maior impacto na morbimortalidade moderna são:",
    "options": [
      "O saneamento básico e o controle de vetores, que continuam sendo os determinantes exclusivos da saúde nas populações urbanas contemporâneas.",
      "O estilo de vida e o ambiente, superando a influência da biologia humana e da organização dos serviços de saúde na determinação das doenças crônicas.",
      "A biologia humana e a genética, que determinam a suscetibilidade individual às doenças infecciosas e crônicas, sendo o principal foco da prevenção.",
      "A organização dos serviços de assistência médica, cuja ampliação e tecnificação são os principais responsáveis pelo aumento da esperança de vida no último século."
    ],
    "correctAnswer": 1,
    "explanation": "O Relatório Lalonde (Canadá, 1974) definiu o 'campo da saúde' em quatro componentes: biologia humana, ambiente, estilo de vida e organização da assistência. Concluiu que estilo de vida e ambiente respondem pela maior parte da morbimortalidade, embora a maior parte dos gastos fosse destinada à assistência médica.",
    "commentary": "Saneamento e vetores exclusivos (A): o relatório não os coloca como determinantes exclusivos; são parte do componente ambiente.\n\nBiologia humana (C): é um dos componentes, mas não o de maior impacto na análise de Lalonde.\n\nServiços de assistência (D): o relatório mostrou o contrário — recebiam a maior parte dos recursos com impacto relativamente menor.",
    "reference": "Lalonde M. – A new perspective on the health of Canadians (1974); Buss PM – Promoção da saúde e qualidade de vida (2000)",
    "tags": [
      "campo da saúde",
      "promoção da saúde",
      "saúde coletiva"
    ],
    "tip": "Lalonde: estilo de vida e ambiente pesam mais que a assistência."
  },
  {
    "id": "ipsemg2026-80",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Durante a investigação de um surto de gastroenterite em um navio de cruzeiro, a equipe de vigilância epidemiológica construiu a curva epidêmica e identificou que todos os casos surgiram em um intervalo de tempo muito curto (dentro de 24 horas), sugerindo uma exposição simultânea a uma fonte comum.\n\nPara confirmar a hipótese e identificar o alimento contaminado, a medida de associação epidemiológica adequada a ser calculada entre os passageiros (expostos e não expostos a cada alimento servido) é:",
    "options": [
      "O risco relativo ajustado, utilizando regressão logística para eliminar fatores de confusão crônicos, dado que o surto agudo sofre influência de doenças prévias.",
      "A taxa de letalidade, que avalia a gravidade do surto dividindo o número de óbitos pelo número total de doentes, fundamental para definir a virulência do agente.",
      "A prevalência de exposição, que mede a proporção de passageiros que consumiram cada alimento, independentemente de terem adoecido ou não.",
      "A taxa de ataque, que compara a incidência da doença entre os que comeram determinado alimento e a incidência entre os que não comeram, permitindo identificar o veículo provável de infecção."
    ],
    "correctAnswer": 3,
    "explanation": "Em surto de fonte comum, compara-se a taxa de ataque (incidência no período do surto) entre os que comeram e os que não comeram cada alimento. O alimento com maior diferença (ou maior razão) entre as taxas de ataque é o veículo provável.",
    "commentary": "Risco relativo ajustado por regressão (A): pode ser usado em análises posteriores, mas não é a medida básica de investigação do surto; além disso, regressão logística fornece odds ratio, não risco relativo.\n\nLetalidade (B): mede gravidade, não identifica o alimento.\n\nPrevalência de exposição (C): sem comparar doentes e não doentes, não estabelece associação.",
    "reference": "Ministério da Saúde – Manual integrado de vigilância, prevenção e controle de doenças transmitidas por alimentos (2010)",
    "tags": [
      "investigação de surto",
      "taxa de ataque",
      "doenças transmitidas por alimentos",
      "vigilância epidemiológica"
    ],
    "tip": "Surto alimentar: compare a taxa de ataque de quem comeu e de quem não comeu."
  },
  {
    "id": "ipsemg2026-81",
    "topography": "1.1",
    "module": "Pediatria",
    "text": "A Síndrome de Guillain-Barré (SGB) é a causa mais comum de paralisia flácida aguda na infância pós-erradicação da pólio. Uma criança de 6 anos apresenta fraqueza muscular ascendente e simétrica, iniciada nas pernas há 3 dias, evoluindo com dificuldade para deambular. O exame neurológico revela arreflexia global. A análise do líquido cefalorraquidiano (LCR) é fundamental para o diagnóstico.\n\nConsiderando as alterações típicas do líquor na Síndrome de Guillain-Barré, assinale a alternativa correta.",
    "options": [
      "O achado clássico no LCR é a dissociação albuminocitológica, caracterizada por hiperproteinorraquia (aumento de proteínas) com contagem de células (leucócitos) normal, refletindo a inflamação das raízes nervosas sem pleocitose infecciosa.",
      "O LCR apresenta pleocitose linfomonocitária importante (> 50 células/mm³) e proteínas normais, indicando uma meningorradiculite viral ativa que requer isolamento.",
      "O exame do líquor é invariavelmente normal na primeira semana de doença, sendo inútil para o diagnóstico, que deve basear-se exclusivamente na eletroneuromiografia mostrando bloqueio de condução.",
      "A presença de bandas oligoclonais de IgG no líquor é o marcador diagnóstico específico, confirmando a natureza desmielinizante central da doença."
    ],
    "correctAnswer": 0,
    "explanation": "Na síndrome de Guillain-Barré, o líquor mostra dissociação albuminocitológica: proteína elevada com celularidade normal (< 10 células/mm³). A alteração costuma surgir após a primeira semana; pleocitose > 50 células sugere outro diagnóstico (HIV, Lyme, poliomielite, neoplasia).",
    "commentary": "Pleocitose com proteína normal (B): é o oposto do padrão típico e sugere meningite ou mielite viral.\n\nLíquor inútil (C): pode ser normal no início, mas o exame é parte importante do diagnóstico; a eletroneuromiografia é complementar.\n\nBandas oligoclonais (D): são típicas da esclerose múltipla (desmielinização central); a SGB é polirradiculoneuropatia periférica.",
    "reference": "Willison HJ et al. – Guillain-Barré syndrome, Lancet 2016; Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "síndrome de Guillain-Barré",
      "dissociação albuminocitológica",
      "paralisia flácida aguda",
      "neurologia pediátrica"
    ],
    "tip": "Guillain-Barré: proteína alta, células normais."
  },
  {
    "id": "ipsemg2026-82",
    "topography": "11",
    "module": "Pediatria",
    "text": "O Hipotireoidismo Congênito (HC) é uma das causas mais comuns de deficiência intelectual evitável. A etiologia pode ser classificada em disgenesia (defeito na formação da glândula) ou disormonogênese (defeito na síntese hormonal). Um recém-nascido é diagnosticado com HC pelo teste do pezinho (TSH elevado, T4 baixo). A ultrassonografia de tireoide revela uma glândula tópica e aumentada de volume (bócio).\n\nConsiderando a etiologia do hipotireoidismo congênito descrito, assinale a alternativa correta.",
    "options": [
      "Trata-se de deficiência de iodo endêmica grave, uma vez que o bócio congênito não ocorre em defeitos enzimáticos genéticos, sendo exclusivo da carência nutricional materna.",
      "O bócio confirma o diagnóstico de Disgenesia Tireoidiana (Ectopia ou Hipoplasia), onde o tecido tireoidiano residual tenta compensar a falha funcional através da hipertrofia.",
      "O achado de bócio indica Disormonogênese Tireoidiana, um defeito autossômico recessivo em alguma das etapas da síntese do hormônio tireoidiano (ex: deficiência da tireoperoxidase), pois o TSH elevado estimula o crescimento do tecido glandular presente, porém ineficiente.",
      "O quadro é característico de passagem transplacentária de anticorpos maternos (TRAB bloqueador), causando um bloqueio transitório da glândula fetal, com bócio reacional que regride espontaneamente em 3 meses."
    ],
    "correctAnswer": 2,
    "explanation": "Bócio (tireoide tópica e aumentada) no hipotireoidismo congênito aponta para disormonogênese: defeito, em geral autossômico recessivo, numa etapa da síntese hormonal (TPO, tireoglobulina, transporte de iodo). O TSH elevado estimula uma glândula presente mas incapaz de produzir hormônio. A causa mais comum de HC, porém, é a disgenesia (ectopia, hipoplasia, agenesia), sem bócio.",
    "commentary": "Carência de iodo (A): também causa bócio, mas não é o único mecanismo — os defeitos enzimáticos são causa clássica de bócio congênito.\n\nDisgenesia (B): a glândula é ectópica, hipoplásica ou ausente; não há bócio.\n\nAnticorpos maternos (D): o TRAb bloqueador causa hipotireoidismo transitório, mas normalmente sem bócio; não é a explicação mais provável aqui.",
    "reference": "SBP/SBEM – Hipotireoidismo congênito: triagem neonatal (2018); Ministério da Saúde – PCDT Hipotireoidismo congênito",
    "tags": [
      "hipotireoidismo congênito",
      "disormonogênese",
      "triagem neonatal",
      "endocrinologia pediátrica"
    ],
    "tip": "HC com bócio = disormonogênese; sem bócio = disgenesia."
  },
  {
    "id": "ipsemg2026-83",
    "topography": "9",
    "topic": "Anemia hemolítica",
    "module": "Pediatria",
    "text": "A Esferocitose Hereditária é a anemia hemolítica congênita mais comum por defeito de membrana. Um escolar de 8 anos apresenta anemia crônica, icterícia flutuante e esplenomegalia palpável a 4 cm do rebordo costal. O teste de Coombs direto é negativo. O hemograma mostra microesferócitos.\n\nQual parâmetro hematimétrico do hemograma automatizado é altamente sugestivo desta condição e qual a complicação que pode exigir colecistectomia?",
    "options": [
      "O RDW (Red Cell Distribution Width) normal exclui a esferocitose, pois os esferócitos são homogêneos; a complicação cirúrgica frequente é a ruptura esplênica espontânea.",
      "A presença de hemoglobina fetal (HbF) elevada na eletroforese é o marcador diagnóstico; a colecistectomia é indicada para prevenir o carcinoma de vesícula biliar.",
      "O Volume Corpuscular Médio (VCM) elevado (> 100 fL) é o principal marcador, devido à reticulocitose intensa; a complicação biliar mais comum é a colangite esclerosante primária.",
      "A Concentração de Hemoglobina Corpuscular Média (CHCM) elevada (> 36 g/dL) é um marcador muito específico de esferocitose, refletindo a desidratação celular; a colelitíase (cálculos biliares de bilirrubinato de cálcio) é a complicação biliar frequente decorrente da hemólise crônica."
    ],
    "correctAnswer": 3,
    "explanation": "Na esferocitose hereditária, a perda de membrana deixa a hemácia esférica e desidratada, com CHCM elevado (> 36 g/dL) — achado muito sugestivo, associado a RDW aumentado. A hemólise crônica produz bilirrubina em excesso e cálculos de bilirrubinato de cálcio (pigmentares); colelitíase sintomática indica colecistectomia (às vezes junto com esplenectomia).",
    "commentary": "RDW normal e ruptura esplênica (A): o RDW costuma estar aumentado; a ruptura esplênica não é a complicação que leva à colecistectomia.\n\nHbF elevada (B): é marcador de hemoglobinopatias como a beta-talassemia; a colecistectomia é por cálculos, não para prevenir câncer.\n\nVCM > 100 e colangite esclerosante (C): o VCM é normal ou baixo; a complicação biliar é colelitíase.",
    "reference": "Bolton-Maggs et al. – Guidelines for the diagnosis and management of hereditary spherocytosis (BCSH, 2011)",
    "tags": [
      "esferocitose hereditária",
      "anemia hemolítica",
      "colelitíase",
      "hematologia pediátrica"
    ],
    "tip": "Esferocitose: CHCM alto, Coombs negativo, cálculo pigmentar."
  },
  {
    "id": "ipsemg2026-84",
    "topography": "11",
    "module": "Pediatria",
    "text": "A Síndrome da Pele Escaldada Estafilocócica é uma dermatose bolhosa grave mediada por toxinas. Um lactente de 2 meses apresenta febre, irritabilidade e um eritema difuso e doloroso, seguido pelo surgimento de bolhas flácidas que se rompem facilmente à fricção (Sinal de Nikolsky positivo), deixando áreas extensas de exulceração. A fisiopatologia específica diferencia esta condição de outras farmacodermias graves.\n\nSobre a fisiopatologia da síndrome da pele escaldada estafilocócica, assinale a alternativa correta.",
    "options": [
      "A doença é causada pelas toxinas esfoliativas A e B produzidas pelo Staphylococcus aureus, que clivam a desmogleína-1 na camada granulosa da epiderme, causando uma bolha intraepidérmica superficial, sem necrose de toda a epiderme.",
      "Trata-se de uma infecção direta da pele por Streptococcus pyogenes (Fasciíte Necrosante), onde as bactérias invadem o tecido subcutâneo e a fáscia muscular, exigindo desbridamento cirúrgico imediato.",
      "O quadro decorre de uma reação de hipersensibilidade tardia a fármacos (Síndrome de Stevens-Johnson), envolvendo necrose de toda a espessura da epiderme e descolamento na junção dermo-epidérmica.",
      "A patologia é o Pênfigo Foliáceo endêmico (Fogo Selvagem), uma doença autoimune mediada por anticorpos IgG4, cujo início abrupto em lactentes é característico em áreas endêmicas."
    ],
    "correctAnswer": 0,
    "explanation": "A síndrome da pele escaldada estafilocócica é causada pelas toxinas esfoliativas A e B do S. aureus, que clivam a desmogleína-1 na camada granulosa. A bolha é intraepidérmica e superficial, sem necrose de toda a epiderme (o que a diferencia da necrólise epidérmica tóxica), e as mucosas são poupadas. É mais comum em lactentes e crianças pequenas, que eliminam mal a toxina pelo rim.",
    "commentary": "Fasciíte necrosante (B): é infecção profunda (subcutâneo e fáscia) por estreptococo ou polimicrobiana, sem bolhas superficiais difusas com Nikolsky.\n\nStevens-Johnson (C): é reação a drogas com necrose de toda a espessura da epiderme e acometimento de mucosas.\n\nPênfigo foliáceo endêmico (D): também atinge a desmogleína-1, mas é autoimune (IgG4), crônico e raro em lactentes.",
    "reference": "Kliegman – Nelson Textbook of Pediatrics, 21ª ed.; Bolognia – Dermatologia, 4ª ed.",
    "tags": [
      "síndrome da pele escaldada estafilocócica",
      "dermatologia pediátrica"
    ],
    "tip": "Pele escaldada: desmogleína-1, bolha superficial, mucosas poupadas."
  },
  {
    "id": "ipsemg2026-85",
    "topography": "11",
    "module": "Pediatria",
    "text": "A Válvula de Uretra Posterior (VUP) é a causa mais comum de obstrução infravesical grave em meninos. O diagnóstico pode ser suspeitado ainda no pré-natal ou ao nascimento. Um recém-nascido do sexo masculino apresenta globo vesical palpável, jato urinário fraco (gotejamento) e ultrassonografia evidenciando hidronefrose bilateral e bexiga de paredes espessadas. A complicação renal associada a esta condição deve ser prevenida.\n\nCom base nas informações apresentadas, assinale a alternativa correta.",
    "options": [
      "A VUP causa uropatia obstrutiva que pode levar à displasia renal (se precoce in utero) e insuficiência renal crônica; o manejo inicial envolve a drenagem vesical (sondagem) para descompressão e correção cirúrgica (ablação da válvula) o mais breve possível.",
      "A VUP está associada à Síndrome de Prune-Belly, e a fraqueza da musculatura abdominal impede a cirurgia, sendo a vesicostomia cutânea permanente a única opção.",
      "A condição é benigna e resolve-se espontaneamente com o crescimento da uretra, devendo-se manter apenas profilaxia antibiótica para evitar infecção urinária até os 2 anos.",
      "O tratamento definitivo é o transplante renal imediato, pois os rins são invariavelmente não funcionantes ao nascimento, não havendo benefício na desobstrução da via urinária."
    ],
    "correctAnswer": 0,
    "explanation": "A válvula de uretra posterior causa obstrução infravesical em meninos, com bexiga de parede espessa, hidronefrose bilateral e, se a obstrução for precoce in utero, displasia renal e insuficiência renal crônica. Ao nascer: drenagem vesical imediata (sonda uretral), estabilização e ablação endoscópica da válvula assim que possível.",
    "commentary": "Prune-belly (B): é síndrome distinta (deficiência da musculatura abdominal, criptorquidia, dilatação urinária); não é a associação típica nem impede cirurgia.\n\nResolução espontânea (C): a válvula não regride; sem tratamento, a lesão renal progride.\n\nTransplante imediato (D): a desobstrução preserva a função renal; o transplante é para os que evoluem para doença renal terminal.",
    "reference": "Kliegman – Nelson Textbook of Pediatrics, 21ª ed.; Campbell-Walsh-Wein Urology, 12ª ed.",
    "tags": [
      "válvula de uretra posterior",
      "hidronefrose",
      "uropatia obstrutiva",
      "urologia pediátrica"
    ],
    "tip": "Menino com bexiga grossa e jato fraco: válvula de uretra posterior."
  },
  {
    "id": "ipsemg2026-86",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Um recém-nascido com 10 dias de vida chega ao pronto-socorro em choque cardiogênico grave (má perfusão, pulsos femorais ausentes, acidose metabólica severa), mas com saturação de oxigênio diferencial (maior no membro superior direito do que nos membros inferiores). O bebê teve alta da maternidade saudável. O quadro clínico súbito na segunda semana de vida sugere o fechamento de uma estrutura fetal.\n\nConsiderando o quadro clínico e hemodinâmico apresentado, assinale a alternativa correta.",
    "options": [
      "O quadro é de Transposição das Grandes Artérias, e a deterioração deve-se ao fechamento do forame oval, exigindo atriosseptostomia por balão (Rashkind) de urgência.",
      "Trata-se de Tetralogia de Fallot com atresia pulmonar, onde o fechamento do canal arterial interrompeu o fluxo pulmonar, exigindo Prostaglandina E1 para melhorar a saturação, mas sem impacto nos pulsos femorais.",
      "O diagnóstico é Coarctação da Aorta crítica (lesão ducto-dependente sistêmica), e a conduta imediata para salvar a vida do paciente, antes da correção cirúrgica, é a infusão contínua de Prostaglandina E1 (Alprostadil) para reabrir o canal arterial e restabelecer a perfusão sistêmica.",
      "A hipótese principal é Sepse Neonatal Tardia com choque séptico, devendo-se iniciar antibióticos e expansão volêmica vigorosa, pois cardiopatias congênitas críticas manifestam-se obrigatoriamente nas primeiras 24 horas de vida."
    ],
    "correctAnswer": 2,
    "explanation": "Choque na 2ª semana, com pulsos femorais ausentes e saturação maior no membro superior direito que nos inferiores, indica lesão obstrutiva do coração esquerdo com fluxo sistêmico dependente do canal arterial — coarctação crítica da aorta. Com o fechamento do canal, a perfusão abaixo da coarctação cai. A conduta imediata é prostaglandina E1 (alprostadil) para reabrir o canal, seguida de correção cirúrgica.",
    "commentary": "Transposição das grandes artérias (A): causa cianose intensa e precoce (primeiras horas), sem diferença de pulsos entre membros; depende de mistura atrial e ductal.\n\nTetralogia com atresia pulmonar (B): lesão ducto-dependente pulmonar, com cianose grave e pulsos femorais preservados.\n\nSepse tardia (D): deve ser considerada, mas pulsos femorais ausentes e saturação diferencial apontam cardiopatia; e cardiopatias ducto-dependentes podem se manifestar após a alta, quando o canal fecha.",
    "reference": "SBP – Diagnóstico precoce de cardiopatia congênita crítica: teste do coraçãozinho (2022); Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "coarctação da aorta",
      "cardiopatia congênita",
      "prostaglandina E1",
      "canal arterial",
      "cardiologia pediátrica"
    ],
    "tip": "Choque na 2ª semana + pulsos femorais ausentes = coarctação: PGE1."
  },
  {
    "id": "ipsemg2026-87",
    "topography": "2.2",
    "topic": "Febre reumática",
    "module": "Pediatria",
    "text": "A Febre Reumática (FR) é uma complicação tardia e não supurativa da infecção estreptocócica. As estratégias de prevenção são divididas em níveis. Um paciente de 12 anos com diagnóstico prévio de Febre Reumática e cardite curada (sem sequelas valvares residuais) deve ser submetido a uma estratégia específica para evitar novos surtos.\n\nCom base nas estratégias de prevenção da febre reumática, assinale a alternativa correta.",
    "options": [
      "A estratégia indicada é a Profilaxia Secundária, realizada preferencialmente com Penicilina G Benzatina intramuscular a cada 21 dias, devendo ser mantida até os 21 anos de idade ou por 5 anos após o último surto (o que cobrir maior tempo), para prevenir reinfecções estreptocócicas.",
      "A profilaxia indicada é a Primária Contínua, utilizando azitromicina oral diária, pois a penicilina intramuscular não é capaz de erradicar o estado de portador na orofaringe em pacientes reumáticos.",
      "A conduta correta é a Profilaxia Primária, que consiste no tratamento intensivo das faringoamigdalites agudas apenas quando ocorrerem, utilizando amoxicilina oral, sem necessidade de medicação contínua.",
      "Trata-se de Prevenção Terciária, focada na reabilitação cardíaca e uso de inibidores da ECA para prevenir a remodelação ventricular, uma vez que a prevenção de novos surtos não altera o prognóstico da doença já instalada."
    ],
    "correctAnswer": 0,
    "explanation": "Após febre reumática, a prevenção de novos surtos é a profilaxia secundária com penicilina G benzatina IM a cada 21 dias (a cada 15 dias em casos selecionados). Com cardite que não deixou sequela, mantém-se até os 25 anos ou por 10 anos após o último surto (o que for mais longo), segundo a diretriz brasileira; sem cardite, até os 21 anos ou 5 anos após o último surto. A alternativa A é a única com a estratégia correta (profilaxia secundária com benzatina).",
    "commentary": "Azitromicina diária (B): o macrolídeo é alternativa só para alérgicos à penicilina; a benzatina é a escolha e é eficaz.\n\nProfilaxia primária (C): é o tratamento da faringoamigdalite para evitar o primeiro surto; quem já teve febre reumática precisa de profilaxia contínua.\n\nPrevenção terciária com IECA (D): não substitui a profilaxia; evitar novos surtos muda o prognóstico, pois cada recorrência agrava a lesão valvar.\n\nObservação: pela Diretriz Brasileira de Febre Reumática, cardite sem sequela exige profilaxia até os 25 anos ou 10 anos após o último surto; o prazo citado na alternativa A (21 anos ou 5 anos) é o de febre reumática sem cardite.",
    "reference": "Sociedade Brasileira de Cardiologia – Diretrizes Brasileiras para o Diagnóstico, Tratamento e Prevenção da Febre Reumática (2009)",
    "tags": [
      "febre reumática",
      "profilaxia secundária",
      "penicilina benzatina",
      "cardiologia pediátrica"
    ],
    "tip": "Febre reumática: benzatina a cada 21 dias; duração depende da cardite."
  },
  {
    "id": "ipsemg2026-88",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "A avaliação do crescimento requer a distinção entre variantes normais e patológicas. Analise as afirmativas a seguir sobre a Baixa Estatura.\n\nI. A deficiência do gene SHOX (Short Stature Homeobox), localizado na região pseudoautossômica dos cromossomos sexuais, é a causa da baixa estatura na Discondrosteose de Léri-Weill e contribui significativamente para o déficit estatural na Síndrome de Turner.\nII. O hipotireoidismo adquirido na infância manifesta-se tipicamente com parada ou desaceleração importante da velocidade de crescimento, associada a um avanço da idade óssea em relação à idade cronológica.\nIII. Na Puberdade Precoce Verdadeira (Central), a criança apresenta aceleração inicial do crescimento e avanço da idade óssea, o que paradoxalmente resulta em baixa estatura final devido ao fechamento epifisário prematuro.\n\nEstá correto o que se afirma em:",
    "options": [
      "I e III, apenas.",
      "I, II e III.",
      "II e III, apenas.",
      "I e II, apenas."
    ],
    "correctAnswer": 0,
    "explanation": "I correta: a haploinsuficiência do SHOX, na região pseudoautossômica dos cromossomos X e Y, causa a discondrosteose de Léri-Weill e boa parte da baixa estatura da síndrome de Turner. III correta: na puberdade precoce central, o estrogênio acelera o crescimento e a maturação óssea, fechando as epífises cedo — a estatura final fica baixa se não houver tratamento. II falsa: no hipotireoidismo adquirido a idade óssea fica atrasada, não avançada.",
    "commentary": "I, II e III (B), II e III (C) e I e II (D): incluem a II, que é falsa — o hipotireoidismo atrasa a idade óssea.",
    "reference": "SBP – Tratado de Pediatria, 5ª ed.; Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "baixa estatura",
      "gene SHOX",
      "idade óssea",
      "endocrinologia pediátrica"
    ],
    "tip": "Hipotireoidismo: cresce pouco e a idade óssea atrasa."
  },
  {
    "id": "ipsemg2026-89",
    "topography": "6.2",
    "module": "Pediatria",
    "text": "A Epifisiólise da Cabeça Femoral (ECF) é uma patologia ortopédica classicamente associada à obesidade na adolescência, decorrente de fatores mecânicos e hormonais. Um adolescente de 13 anos, com Índice de Massa Corporal (IMC) acima do percentil 95, queixa-se de dor na face medial da coxa e no joelho direito há 3 semanas, com claudicação antálgica. O exame físico do quadril revela limitação da rotação interna. A fisiopatologia e a conduta imediata diante da suspeita clínica exigem precisão para evitar necrose avascular.\n\nCom base nas informações apresentadas sobre a epifisiólise da cabeça femoral na adolescência, assinale a alternativa correta.",
    "options": [
      "O deslocamento ocorre na zona hipertrófica da placa fisária, enfraquecida pelo estirão puberal e sobrecarregada pelo excesso de peso, exigindo a retirada imediata de carga e fixação cirúrgica in situ para prevenir a progressão do deslizamento.",
      "O quadro decorre da necrose avascular idiopática da cabeça femoral (Doença de Legg-Calvé-Perthes), cujo tratamento na adolescência é conservador, visando apenas ao alívio da dor, uma vez que a reossificação é espontânea.",
      "Trata-se de uma apofisite de tração na tuberosidade da tíbia (Osgood-Schlatter), comum em adolescentes obesos, devendo ser tratada com fisioterapia e redução da atividade física de impacto.",
      "A patologia é causada pela inflamação transitória da sinóvia (sinovite), sendo autolimitada e tratada com repouso e anti-inflamatórios não esteroidais, sem necessidade de intervenção cirúrgica na fase aguda."
    ],
    "correctAnswer": 0,
    "explanation": "A epifisiólise da cabeça femoral ocorre em adolescente obeso, no estirão, com deslizamento da epífise através da zona hipertrófica da placa fisária. Dor referida no joelho ou face medial da coxa, claudicação e limitação da rotação interna (sinal de Drehmann) são típicos. A conduta é retirar a carga imediatamente e fixar in situ com parafuso, para evitar progressão e necrose avascular.",
    "commentary": "Legg-Calvé-Perthes (B): ocorre em crianças de 4–8 anos e é necrose avascular idiopática, não deslizamento epifisário.\n\nOsgood-Schlatter (C): dor na tuberosidade anterior da tíbia, sem limitação da rotação do quadril.\n\nSinovite transitória (D): acomete crianças menores, geralmente após infecção viral, com evolução autolimitada em dias.",
    "reference": "SBOT – Ortopedia pediátrica; Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "epifisiólise da cabeça femoral",
      "ortopedia pediátrica",
      "obesidade",
      "adolescência"
    ],
    "tip": "Adolescente obeso com dor no joelho: examine o quadril."
  },
  {
    "id": "ipsemg2026-90",
    "module": "Pediatria",
    "text": "A Doença Granulomatosa Crônica (DGC) é uma imunodeficiência primária do fagócito. Um menino de 3 anos apresenta história de abscessos cutâneos recorrentes, adenite supurativa e pneumonia por Aspergillus. O Nitroblue Tetrazolium (NBT) ou a citometria de fluxo com diidrorodamina (DHR) mostram ausência de \"burst\" oxidativo.\n\nConsiderando a fisiopatologia e as características clínicas da doença granulomatosa crônica, assinale a alternativa correta.",
    "options": [
      "O defeito reside na falha de adesão dos leucócitos ao endotélio (Deficiência de Adesão Leucocitária - LAD), impedindo a formação de pus (abscessos frios) e causando onfalite tardia.",
      "A patologia decorre da deficiência de mieloperoxidase, uma enzima secundária dos grânulos azurófilos, resultando em infecções fúngicas disseminadas, mas preservando a capacidade de matar bactérias.",
      "Trata-se da Síndrome de Chédiak-Higashi, caracterizada por albinismo parcial e grânulos gigantes nos leucócitos, que impedem a fusão do fagossomo com o lisossomo.",
      "A doença é causada por um defeito no complexo enzimático NADPH oxidase, impedindo a produção de superóxido e espécies reativas de oxigênio, essenciais para a morte intracelular de microrganismos catalase-positivos (como Staphylococcus aureus)."
    ],
    "correctAnswer": 3,
    "explanation": "A doença granulomatosa crônica é causada por defeito no complexo NADPH oxidase (ligado ao X em ~2/3 dos casos, gene CYBB). O fagócito engloba mas não produz superóxido e espécies reativas de oxigênio — o teste do NBT ou DHR é anormal — e não mata germes catalase-positivos (S. aureus, Aspergillus, Serratia, Burkholderia, Nocardia), causando abscessos, adenites e granulomas.",
    "commentary": "Deficiência de adesão leucocitária (A): há leucocitose sem pus, queda tardia do coto umbilical e onfalite; o burst oxidativo é normal.\n\nDeficiência de mieloperoxidase (B): geralmente assintomática; o NBT/DHR é normal.\n\nChédiak-Higashi (C): albinismo parcial, grânulos gigantes e defeito de fusão fagolisossomal; o burst oxidativo é normal.",
    "reference": "Kliegman – Nelson Textbook of Pediatrics, 21ª ed.; ASBAI – Imunodeficiências primárias",
    "tags": [
      "doença granulomatosa crônica",
      "imunodeficiência primária",
      "NADPH oxidase",
      "imunologia"
    ],
    "tip": "DGC: NBT/DHR alterado e germes catalase-positivos."
  },
  {
    "id": "ipsemg2026-91",
    "topography": "11",
    "module": "Pediatria",
    "text": "A Síndrome Alcoólica Fetal (SAF) representa o extremo mais grave do Espectro de Desordens Fetais Alcoólicas (FASD). O diagnóstico é clínico e baseia-se em uma tríade de achados, além da confirmação ou forte suspeita de exposição materna ao álcool. Registre V para as afirmativas verdadeiras e F para as falsas sobre os critérios diagnósticos.\n\n( ) As características faciais dismórficas cardinais incluem fendas palpebrais curtas, filtro nasal plano (apagado) e lábio superior fino (vermelhão do lábio hipoplásico).\n( ) O comprometimento do crescimento deve ser documentado, manifestando-se como peso e/ou estatura abaixo do percentil 10, podendo ocorrer no período pré-natal, pós-natal ou em ambos.\n( ) O envolvimento do sistema nervoso central é obrigatório, podendo manifestar-se como microcefalia (perímetro cefálico < percentil 10), anomalias estruturais cerebrais ou déficits cognitivos/comportamentais significativos.\n( ) A presença de cardiopatia congênita, especificamente a comunicação interventricular (CIV), é um critério obrigatório para o diagnóstico de SAF completa, diferenciando-a das formas parciais.\n\nAssinale a alternativa que apresenta a sequência correta, de cima para baixo.",
    "options": [
      "V, V, F, F.",
      "V, F, V, V.",
      "F, V, F, V.",
      "V, V, V, F."
    ],
    "correctAnswer": 0,
    "explanation": "Para síndrome alcoólica fetal completa: dismorfia facial característica (fendas palpebrais curtas, filtro liso, lábio superior fino) — V; déficit de crescimento (peso ou estatura ≤ percentil 10, pré ou pós-natal) — V; e envolvimento do SNC (microcefalia, anomalia estrutural ou déficit neurocomportamental). Cardiopatia não é critério obrigatório — F. A banca considerou o 3º item falso por entender que microcefalia exige perímetro cefálico abaixo do percentil 3 (ou −2 DP), e não abaixo do percentil 10; indicou V, V, F, F.",
    "commentary": "V, F, V, V (B) e F, V, F, V (C): aceitam a cardiopatia (CIV) como critério obrigatório, o que é falso.\n\nV, V, V, F (D): considera verdadeiro o item do sistema nervoso central.\n\nObservação: pelos critérios do IOM revisados (Hoyme, 2016), usados nas diretrizes de espectro alcoólico fetal, o ponto de corte do perímetro cefálico é justamente o percentil 10, e o comprometimento neurológico é exigido para a SAF completa, de modo que a sequência V, V, V, F (D) também é defensável.",
    "reference": "Hoyme HE et al. – Updated clinical guidelines for diagnosing fetal alcohol spectrum disorders, Pediatrics 2016",
    "tags": [
      "síndrome alcoólica fetal",
      "espectro de desordens fetais alcoólicas",
      "genética",
      "neonatologia"
    ],
    "tip": "SAF: face típica + crescimento + SNC.",
    "alert": "Gabarito oficial discutível: pelos critérios atuais (Hoyme, 2016), o comprometimento do SNC é obrigatório para SAF completa. A letra D (V, V, V, F) também é aceita aqui.",
    "alsoAccepted": [
      3
    ]
  },
  {
    "id": "ipsemg2026-92",
    "topography": "6.1",
    "topic": "Osteomielite",
    "module": "Pediatria",
    "text": "A osteomielite aguda hematogênica em crianças apresenta microbiologia idade-dependente. Em pré-escolares (especialmente entre 6 meses e 4 anos), um patógeno específico ganhou relevância, muitas vezes apresentando cultura negativa nos meios convencionais (germe fastidioso) e quadro clínico mais insidioso.\n\nConsiderando a microbiologia da osteomielite aguda hematogênica em pré-escolares, assinale a alternativa correta.",
    "options": [
      "A Salmonella spp. é o agente mais comum em pré-escolares saudáveis, devido à translocação bacteriana intestinal, devendo o tratamento cobrir bacilos Gram-negativos entéricos.",
      "O agente etiológico emergente nessa faixa etária é a Kingella kingae, um cocobacilo Gram-negativo que coloniza a orofaringe, exigindo a inoculação do material de biópsia óssea ou aspirado articular diretamente em frascos de hemocultura para seu isolamento.",
      "O Staphylococcus aureus resistente à meticilina (MRSA) é o agente exclusivo de osteomielite com cultura negativa, devendo ser tratado empiricamente com Vancomicina em todos os casos.",
      "O Haemophilus influenzae tipo b (Hib) voltou a ser a principal causa de osteomielite nessa faixa etária devido à falha vacinal, apresentando-se com febre alta e toxemia."
    ],
    "correctAnswer": 1,
    "explanation": "Em crianças de 6 meses a 4 anos, a Kingella kingae, cocobacilo Gram-negativo que coloniza a orofaringe, é causa importante de osteomielite e artrite séptica, com quadro mais brando e culturas frequentemente negativas. O isolamento melhora ao inocular o material em frascos de hemocultura, e a PCR é o método mais sensível.",
    "commentary": "Salmonella (A): típica de crianças com doença falciforme, não de pré-escolares saudáveis.\n\nMRSA exclusivo (C): o S. aureus continua sendo a causa mais comum em todas as idades, mas não é causa 'exclusiva' de cultura negativa, nem há indicação universal de vancomicina.\n\nHib (D): tornou-se raro após a vacinação.",
    "reference": "Kliegman – Nelson Textbook of Pediatrics, 21ª ed.; IDSA/PIDS – Acute hematogenous osteomyelitis in children (2021)",
    "tags": [
      "osteomielite",
      "infectologia pediátrica",
      "ortopedia pediátrica"
    ],
    "tip": "Pré-escolar com osteoartrite de cultura negativa: Kingella."
  },
  {
    "id": "ipsemg2026-93",
    "topography": "1.1",
    "topic": "Epilepsia",
    "module": "Pediatria",
    "text": "A Epilepsia Rolândica (Epilepsia Benigna da Infância com Pontas Centrotemporais) é a síndrome epiléptica mais comum na idade escolar. O reconhecimento de suas características permite evitar tratamento excessivo. Considere uma criança de 8 anos que apresenta, durante o sono ou ao despertar, crises focais caracterizadas por parestesia unilateral da face, sialorreia, sons guturais e parada da fala, preservando a consciência (se não generalizar).\n\nConsiderando as características clínicas, eletroencefalográficas e o prognóstico da epilepsia rolândica, assinale a alternativa correta.",
    "options": [
      "O tratamento com Carbamazepina deve ser mantido por toda a vida, pois, apesar da remissão clínica, as alterações eletroencefalográficas persistem e representam risco de morte súbita (SUDEP).",
      "A ressonância magnética de crânio é obrigatória para descartar displasia cortical focal na área motora da face, uma vez que a semiologia focal exige a exclusão de lesão estrutural.",
      "A condição evolui invariavelmente para encefalopatia epiléptica com deterioração cognitiva grave (Síndrome de Landau-Kleffner), exigindo tratamento agressivo com corticoides e cirurgia.",
      "O prognóstico é excelente, com remissão espontânea das crises na adolescência (geralmente até os 15-16 anos), e o tratamento medicamentoso muitas vezes não é necessário se as crises forem raras e noturnas."
    ],
    "correctAnswer": 3,
    "explanation": "A epilepsia rolândica (autolimitada com pontas centrotemporais) tem crises focais hemifaciais noturnas, com sialorreia e parada da fala, em crianças de 3 a 13 anos com desenvolvimento normal. O prognóstico é excelente, com remissão na adolescência (geralmente até os 16 anos), e crises raras e noturnas muitas vezes não exigem medicação.",
    "commentary": "Carbamazepina por toda a vida (A): a remissão é a regra; tratamento, quando feito, é temporário.\n\nRessonância obrigatória (B): no quadro típico com EEG característico não é obrigatória.\n\nEvolução invariável para Landau-Kleffner (C): evoluções atípicas são raras; a regra é benignidade.",
    "reference": "ILAE – Classification of epilepsy syndromes with onset in childhood (2022)",
    "tags": [
      "epilepsia rolândica",
      "epilepsia na infância",
      "neurologia pediátrica"
    ],
    "tip": "Rolândica: crise hemifacial noturna, EEG centrotemporal, cura na adolescência."
  },
  {
    "id": "ipsemg2026-94",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Pediatria",
    "text": "O Diabetes tipo MODY (Maturity-Onset Diabetes of the Young) é uma forma monogênica de diabetes que pode ser confundida com DM1 ou DM2. Um adolescente de 15 anos, assintomático, apresenta hiperglicemia de jejum leve e persistente (110-125 mg/dL) detectada em exames de rotina. A HbA1c é de 6,2%. Ele não é obeso e não tem acantose. O pai e a avó paterna têm história de \"diabetes leve\" que não requer insulina. Os autoanticorpos (anti-GAD, anti-IA2) são negativos.\n\nConsiderando as características clínicas, familiares e a fisiopatologia do diabetes monogênico tipo MODY, assinale a alternativa correta.",
    "options": [
      "O quadro é compatível com Diabetes Tipo 1 em fase de \"lua de mel\" (remissão parcial), devendo-se iniciar insulina em baixas doses para preservar a função residual das células beta.",
      "Trata-se de MODY 3 (HNF1A), a forma mais comum, que cursa com glicosúria renal e risco elevado de complicações microvasculares, exigindo tratamento imediato com sulfonilureias em baixas doses.",
      "A hipótese é de Diabetes Tipo 2 incipiente, devendo-se iniciar metformina, pois a ausência de obesidade não exclui a resistência insulínica em adolescentes com forte carga genética.",
      "O diagnóstico provável é MODY 2, causado por uma mutação no gene da Glucoquinase (GCK), que atua como o \"sensor de glicose\" da célula beta, elevando o ponto de ajuste (set point) para a secreção de insulina; o tratamento geralmente é apenas dietético, não sendo necessária medicação hipoglicemiante."
    ],
    "correctAnswer": 3,
    "explanation": "Hiperglicemia de jejum leve e estável (100–145 mg/dL), HbA1c pouco elevada, sem obesidade, autoanticorpos negativos e herança autossômica dominante de 'diabetes leve' = MODY 2 (GCK). A glicoquinase é o sensor de glicose da célula beta; a mutação eleva o limiar para secreção de insulina. Complicações são raras e geralmente não se usa medicação (exceção: algumas gestações).",
    "commentary": "DM1 em lua de mel (A): os autoanticorpos são negativos, e a hiperglicemia estável e familiar não combina com DM1.\n\nMODY 3 (B): causa hiperglicemia progressiva, com risco de complicações, e responde bem a sulfonilureias — mas o quadro de jejum leve e estável é típico de MODY 2.\n\nDM2 incipiente (C): falta obesidade e resistência insulínica (acantose).",
    "reference": "SBD – Diretriz da Sociedade Brasileira de Diabetes (2024): diabetes monogênico; ISPAD Clinical Practice Consensus Guidelines (2022)",
    "tags": [
      "MODY",
      "diabetes monogênico",
      "glicoquinase",
      "endocrinologia pediátrica"
    ],
    "tip": "Jejum levemente alto e estável, família com diabetes leve = MODY 2 (GCK)."
  },
  {
    "id": "ipsemg2026-95",
    "topography": "11",
    "topic": "Obesidade infantil",
    "module": "Pediatria",
    "text": "O Brasil vive um processo de transição nutricional rápido e complexo. Ao analisar o perfil epidemiológico nutricional de crianças e adolescentes brasileiros nas últimas três décadas, observa-se um fenômeno de \"dupla carga\" de má nutrição.\n\nCom base no processo de transição nutricional e no perfil epidemiológico nutricional de crianças e adolescentes no Brasil, assinale a alternativa correta.",
    "options": [
      "A desnutrição crônica (baixa estatura para idade) foi erradicada em todas as regiões do país, persistindo apenas a obesidade como problema de saúde pública, restrita às classes de maior renda.",
      "A transição nutricional caracterizou-se pela substituição da deficiência de micronutrientes (fome oculta) pela obesidade, de modo que a anemia ferropriva e a hipovitaminose A deixaram de ser problemas prevalentes no cenário nacional.",
      "Houve uma redução expressiva da prevalência de desnutrição aguda (baixo peso para idade e baixo peso para altura) e um aumento acelerado da prevalência de sobrepeso e obesidade em todas as faixas etárias e classes sociais, configurando uma epidemia de doenças crônicas não transmissíveis.",
      "O perfil epidemiológico mantém-se estável, com altas taxas de desnutrição energético-proteica grave (Marasmo e Kwashiorkor) predominando sobre a obesidade, que ainda é um fenômeno raro na população pediátrica de baixa renda."
    ],
    "correctAnswer": 2,
    "explanation": "Nas últimas décadas, o Brasil reduziu muito a desnutrição (baixo peso e déficit de crescimento) e viu crescer rapidamente o sobrepeso e a obesidade em todas as idades e classes sociais. É a transição nutricional, que convive com deficiências de micronutrientes (dupla carga).",
    "commentary": "Desnutrição erradicada (A): ainda há déficit de estatura em grupos vulneráveis (indígenas, Norte), e a obesidade não é restrita às classes de maior renda.\n\nFome oculta desapareceu (B): anemia ferropriva e hipovitaminose A continuam prevalentes.\n\nPredomínio de marasmo e kwashiorkor (D): formas graves de desnutrição tornaram-se raras, e a obesidade é crescente inclusive na baixa renda.",
    "reference": "ENANI-2019 – Estudo Nacional de Alimentação e Nutrição Infantil; Ministério da Saúde – Política Nacional de Alimentação e Nutrição (2013)",
    "tags": [
      "transição nutricional",
      "obesidade infantil",
      "desnutrição",
      "nutrição pediátrica"
    ],
    "tip": "Brasil: menos desnutrição, mais obesidade, e anemia persiste."
  },
  {
    "id": "ipsemg2026-96",
    "topography": "11",
    "module": "Pediatria",
    "text": "A Síndrome de Aspiração de Mecônio (SAM) é uma causa grave de insuficiência respiratória neonatal. As diretrizes do Programa de Reanimação Neonatal (SBP/AHA 2022) atualizaram a abordagem do recém-nascido banhado em mecônio. Um recém-nascido a termo, com líquido amniótico meconial espesso, nasce hipotônico e sem respiração espontânea (não vigoroso).\n\nConsiderando as diretrizes atuais de reanimação neonatal para o recém-nascido não vigoroso em presença de líquido amniótico meconial, assinale a alternativa correta.",
    "options": [
      "O recém-nascido deve ser colocado imediatamente no CPAP nasal para evitar o colapso alveolar, sendo a aspiração contraindicada pelo risco de bradicardia reflexa.",
      "A aspiração das vias aéreas superiores (boca e nariz) deve ser feita vigorosamente ainda no períneo materno (antes da saída dos ombros) para evitar a aspiração profunda na primeira respiração.",
      "A conduta atual é levar o recém-nascido à mesa de reanimação e iniciar os passos iniciais (aquecer, secar, posicionar); se não houver resposta (apneia/gasping), iniciar ventilação com pressão positiva (VPP) sob máscara, não sendo mais indicada a intubação traqueal de rotina imediata para aspiração, a menos que haja obstrução traqueal evidente à ventilação.",
      "Deve-se realizar intubação orotraqueal imediata e aspiração da traqueia sob visualização direta antes de qualquer estímulo ou ventilação, para remover o mecônio das vias aéreas inferiores e prevenir a SAM."
    ],
    "correctAnswer": 2,
    "explanation": "Pelo Programa de Reanimação Neonatal da SBP (2022), o RN não vigoroso com líquido meconial é levado à mesa de reanimação e recebe os passos iniciais; se em apneia, respiração irregular ou FC < 100 bpm, inicia-se ventilação com pressão positiva com máscara nos primeiros 60 segundos. Não se faz aspiração traqueal de rotina; ela só é indicada se houver obstrução das vias aéreas que impeça a ventilação.",
    "commentary": "CPAP sem aspiração (A): RN em apneia precisa de ventilação com pressão positiva, não CPAP.\n\nAspiração no períneo (B): a aspiração intraparto não é recomendada.\n\nIntubação e aspiração traqueal de rotina (D): conduta antiga, abandonada; atrasa a ventilação sem reduzir a síndrome de aspiração de mecônio.",
    "reference": "Sociedade Brasileira de Pediatria – Reanimação do recém-nascido ≥ 34 semanas em sala de parto: Diretrizes 2022",
    "tags": [
      "reanimação neonatal",
      "líquido meconial",
      "síndrome de aspiração meconial",
      "neonatologia"
    ],
    "tip": "Mecônio + não vigoroso: passos iniciais e VPP; sem aspiração traqueal de rotina."
  },
  {
    "id": "ipsemg2026-97",
    "topography": "14",
    "topic": "Trauma",
    "module": "Pediatria",
    "text": "No choque hemorrágico pediátrico decorrente de trauma, a hipotensão arterial é um sinal tardio e ominoso. A classificação do choque baseia-se na perda volêmica estimada e nos sinais clínicos. Considere uma criança vítima de trauma abdominal fechado (lesão esplênica) que apresenta taquicardia acentuada, taquipneia, tempo de enchimento capilar > 4 segundos, pulsos periféricos finos e hipotensão sistólica para a idade, com alteração do nível de consciência (torpor).\n\nConsiderando a situação descrita, assinale a alternativa correta.",
    "options": [
      "O paciente está em Choque Classe I (perda < 15% da volemia), uma vez que a hipotensão em crianças ocorre precocemente, logo após pequenas perdas sanguíneas.",
      "Trata-se de Choque Compensado Classe II (perda de 15-30% da volemia), pois a taquicardia é o único sinal confiável, e a hipotensão é apenas uma variação fisiológica do estresse.",
      "A classificação é Choque Irreversível Classe IV (perda > 45%), e nenhuma medida de reanimação volêmica será eficaz, devendo-se iniciar cuidados paliativos.",
      "Este quadro corresponde ao Choque Compensado Classe III (perda de 30-40% da volemia), onde a hipotensão surge como marco da falência dos mecanismos compensatórios, exigindo transfusão de hemoderivados além de cristaloides."
    ],
    "correctAnswer": 3,
    "explanation": "Na criança, a hipotensão é sinal tardio, que aparece com perda de cerca de 30% ou mais da volemia. Taquicardia acentuada, enchimento capilar prolongado, pulsos finos, hipotensão e alteração de consciência configuram choque classe III (perda de 30–40%), quando os mecanismos compensatórios falham. Exige hemoderivados além de cristaloide e controle da hemorragia.",
    "commentary": "Classe I (A): perda < 15%, com sinais vitais praticamente normais; a hipotensão na criança é tardia, não precoce.\n\nClasse II compensado (B): perda de 15–30%, com taquicardia mas sem hipotensão ou alteração importante da consciência.\n\nIrreversível classe IV (C): perda > 40%; mesmo assim, a reanimação agressiva com hemoderivados e cirurgia é indicada — não se passa para cuidados paliativos.\n\nObs.: a alternativa D chama o quadro de 'compensado'; com hipotensão o choque já é descompensado, mas a classificação de perda (classe III) e a conduta estão corretas.",
    "reference": "American College of Surgeons – ATLS, 10ª ed. (2018), capítulo de trauma pediátrico",
    "tags": [
      "choque hemorrágico",
      "trauma pediátrico",
      "trauma esplênico",
      "emergência pediátrica"
    ],
    "tip": "Criança hipotensa no trauma = perdeu ≥ 30% do volume."
  },
  {
    "id": "ipsemg2026-98",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Pediatria",
    "text": "Um menino de 2 anos apresenta episódios de enterorragia (sangue vivo nas fezes) indolor, sem muco, febre ou dor abdominal. O hemograma revela anemia ferropriva moderada. A investigação endoscópica alta e baixa (colonoscopia) foi normal. A suspeita recai sobre uma anomalia congênita remanescente do ducto onfalomesentérico. O método diagnóstico de escolha baseia-se na presença de mucosa gástrica ectópica.\n\nConsiderando o quadro clínico e os métodos diagnósticos disponíveis, assinale a alternativa correta.",
    "options": [
      "A hipótese principal é Duplicação Intestinal, e o diagnóstico deve ser feito por tomografia computadorizada de abdome com contraste oral e venoso para identificar a estrutura cística comunicante.",
      "O quadro é sugestivo de Polipose Juvenil, e a normalidade da colonoscopia indica que os pólipos estão no intestino delgado, sendo necessária a realização de cápsula endoscópica para confirmação.",
      "O diagnóstico provável é Divertículo de Meckel, e o exame padrão-ouro é a Cintilografia com Pertecnetato de Tecnécio-99m, que é captado pelas células parietais da mucosa gástrica ectópica presente no divertículo.",
      "Trata-se de Doença de Crohn de início precoce, devendo-se solicitar dosagem de calprotectina fetal e enteroressonância para visualizar a inflamação transmural do íleo terminal."
    ],
    "correctAnswer": 2,
    "explanation": "Sangramento retal indolor e volumoso em criança pequena, com anemia e endoscopias normais, sugere divertículo de Meckel (remanescente do ducto onfalomesentérico) com mucosa gástrica ectópica que ulcera o íleo adjacente. O exame de escolha é a cintilografia com pertecnetato de tecnécio-99m, captado pelas células da mucosa gástrica ectópica.",
    "commentary": "Duplicação intestinal (A): pode sangrar, mas é menos comum, e a pergunta orienta para o remanescente do ducto onfalomesentérico.\n\nPolipose juvenil (B): o pólipo juvenil costuma estar no reto e sigmoide e seria visto na colonoscopia.\n\nDoença de Crohn precoce (D): cursa com dor, diarreia, perda de peso e alterações inflamatórias; além disso, o exame correto é calprotectina fecal (e não 'fetal').",
    "reference": "Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "divertículo de Meckel",
      "hemorragia digestiva baixa",
      "cintilografia",
      "cirurgia pediátrica",
      "gastroenterologia pediátrica"
    ],
    "tip": "Criança com sangramento indolor volumoso: Meckel e cintilografia com Tc-99m."
  },
  {
    "id": "ipsemg2026-99",
    "topography": "11",
    "topic": "Doença de Kawasaki",
    "module": "Pediatria",
    "text": "O diagnóstico de Doença de Kawasaki (DK) em lactentes jovens (< 6 meses) é desafiador, pois a apresentação é frequentemente incompleta (poucos critérios clínicos), mas o risco de aneurismas coronarianos é paradoxalmente maior. Considere um lactente de 4 meses com febre alta há 7 dias, sem foco infeccioso identificado, apresentando apenas irritabilidade e descamação periungueal tardia. Os exames mostram leucocitose, anemia e plaquetose (600.000/mm³) na segunda semana.\n\nConsiderando as informações apresentadas sobre a Doença de Kawasaki em lactentes jovens, assinale a alternativa correta.",
    "options": [
      "A conduta deve ser expectante, com repetição dos exames em uma semana, pois a trombocitose é reacional à infecção viral e a Doença de Kawasaki não ocorre em lactentes menores de 6 meses devido à proteção por anticorpos maternos.",
      "O diagnóstico de DK deve ser descartado, pois a ausência de 4 dos 5 critérios clínicos clássicos (conjuntivite, rash, alterações orais, linfonodo, alterações de extremidades) inviabiliza o diagnóstico, devendo-se investigar causas virais.",
      "O tratamento com corticosteroides em monoterapia é a escolha, pois a IGIV não é eficaz em casos de DK incompleta ou atípica nesta faixa etária.",
      "A conduta mandatória, conforme as diretrizes da American Heart Association (AHA), é a realização de Ecocardiograma e o início imediato de Imunoglobulina Intravenosa (IGIV) e AAS se houver alterações coronarianas ou persistência de marcadores inflamatórios elevados (PCR/VHS), assumindo-se o diagnóstico de DK Incompleta."
    ],
    "correctAnswer": 3,
    "explanation": "Lactentes < 6 meses com febre ≥ 7 dias sem explicação, mesmo sem outros critérios, devem ser avaliados para Kawasaki incompleto (AHA 2017): PCR/VHS elevados com critérios laboratoriais (anemia, plaquetose após o 7º dia, albumina baixa, leucocitose, piúria, TGP alta) ou ecocardiograma alterado autorizam tratamento com imunoglobulina IV (2 g/kg) e AAS. Nessa faixa etária o risco de aneurisma é maior.",
    "commentary": "Expectante e Kawasaki não ocorre < 6 meses (A): ocorre, e com maior risco coronariano; atrasar o tratamento aumenta aneurismas.\n\nDescartar sem 4 critérios (B): a forma incompleta existe e é frequente em lactentes.\n\nCorticoide em monoterapia (C): a imunoglobulina é o tratamento de escolha também na forma incompleta; corticoide é adjuvante em casos de alto risco ou refratários.",
    "reference": "McCrindle BW et al. – AHA Scientific Statement: diagnosis, treatment and long-term management of Kawasaki disease (2017)",
    "tags": [
      "doença de Kawasaki",
      "imunoglobulina intravenosa",
      "cardiologia pediátrica",
      "reumatologia pediátrica"
    ],
    "tip": "Lactente < 6 meses com febre ≥ 7 dias sem causa: pense em Kawasaki incompleto."
  },
  {
    "id": "ipsemg2026-100",
    "topography": "11",
    "module": "Pediatria",
    "text": "A aspiração de corpo estranho é uma causa frequente de morbidade respiratória. Muitas vezes, o evento agudo passa despercebido (fase de penetração/sufocação ignorada), e a criança evolui com sintomas crônicos. Um menino de 3 anos apresenta tosse crônica e sibilância unilateral fixa (monofônica) que não responde a broncodilatadores, além de episódios recorrentes de pneumonia no mesmo lobo pulmonar.\n\nConsiderando o quadro clínico descrito, assinale a alternativa correta.",
    "options": [
      "Deve-se solicitar tomografia computadorizada de tórax de alta resolução e iniciar corticoide sistêmico por 14 dias, assumindo-se o diagnóstico de asma grave ou malformação congênita (sequestro pulmonar).",
      "A conduta mandatória é a realização de broncoscopia rígida, que serve tanto para o diagnóstico definitivo quanto para a remoção terapêutica do corpo estranho, uma vez que exames de imagem (RX) podem ser normais em objetos radiotransparentes.",
      "O quadro é compatível com tuberculose pulmonar primária, devendo-se realizar o PPD e iniciar o esquema RIPE empiricamente, dado o caráter crônico e unilateral da lesão.",
      "A fisioterapia respiratória agressiva (tapotagem) é a primeira medida para tentar deslocar o corpo estranho para a traqueia, facilitando a sua expulsão pela tosse."
    ],
    "correctAnswer": 1,
    "explanation": "Tosse crônica, sibilância unilateral fixa que não melhora com broncodilatador e pneumonias de repetição no mesmo lobo em criança de 3 anos sugerem corpo estranho brônquico. A radiografia pode ser normal (objetos radiotransparentes, como alimentos); a broncoscopia rígida confirma o diagnóstico e remove o objeto.",
    "commentary": "TC e corticoide para asma (A): a sibilância unilateral fixa não é de asma; atrasar a broncoscopia mantém a obstrução.\n\nTuberculose (C): não se inicia RIPE empiricamente; o quadro localizado e recorrente aponta para obstrução brônquica.\n\nFisioterapia com tapotagem (D): pode deslocar o objeto e causar obstrução total da via aérea — contraindicada.",
    "reference": "SBP – Aspiração de corpo estranho em crianças; Kliegman – Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "aspiração de corpo estranho",
      "broncoscopia",
      "sibilância",
      "pneumologia pediátrica"
    ],
    "tip": "Sibilo unilateral fixo + pneumonia no mesmo lobo = corpo estranho até prova em contrário."
  }
];
