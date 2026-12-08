/**
 * Casos reais de ECG para o aluno analisar e laudar.
 *
 * Traçados do banco PTB-XL (Wagner et al., Scientific Data 2020; PhysioNet, licença CC BY 4.0),
 * reamostrados a 200 Hz em `public/ecg/casos/caso-NN.json` (1 mV = 80 unidades). As medidas vêm do
 * PTB-XL+ (algoritmo 12SL) e o gabarito foi conferido no traçado. Legendas e laudos têm texto próprio.
 */

export type CasoEtapaId = 'ritmo' | 'fc' | 'eixo' | 'p' | 'pr' | 'qrs' | 'st' | 'parede' | 'qtc';

/** Derivações como estão no arquivo do caso (`RITMO` = D2 longo, 10 s). */
export type CasoLead = 'I' | 'II' | 'III' | 'AVR' | 'AVL' | 'AVF' | 'V1' | 'V2' | 'V3' | 'V4' | 'V5' | 'V6' | 'RITMO';

export interface Balao {
  lead: CasoLead;
  text: string;
}

export interface CasoEtapa {
  id: CasoEtapaId;
  label: string;
  pergunta: string;
  opcoes: string[];
  /** Várias respostas podem ser marcadas (QRS). */
  multipla?: boolean;
  /** Só conta como certa se marcar exatamente as respostas do gabarito (Parede). */
  exata?: boolean;
  baloes: Balao[];
  dica: string;
}

export const CASO_ETAPAS: CasoEtapa[] = [
  {
    id: 'ritmo', label: 'Ritmo', pergunta: 'Qual é o ritmo de base (o que comanda os átrios)?',
    opcoes: ['Sinusal', 'Fibrilação atrial', 'Flutter atrial', 'Taquicardia supraventricular', 'Ritmo juncional'],
    baloes: [
      { lead: 'RITMO', text: 'Há P antes de cada QRS? Os RR são iguais?' },
      { lead: 'II', text: 'Sinusal: P positiva em D2' },
      { lead: 'AVR', text: 'Sinusal: P negativa em aVR' },
      { lead: 'V1', text: 'Ondas f e F aparecem bem em V1' },
    ],
    dica: 'P positiva em D1, D2 e aVF e negativa em aVR = sinusal. Sem P e RR irregular = FA. Serrilhado regular = flutter.',
  },
  {
    id: 'fc', label: 'FC', pergunta: 'Qual é a frequência ventricular?',
    opcoes: ['Menor que 50 bpm', '50 a 100 bpm', 'Maior que 100 bpm'],
    baloes: [{ lead: 'RITMO', text: '300 ÷ quadrados grandes entre dois R. Ritmo irregular: QRS em 10 s × 6' }],
    dica: 'Cada quadrado grande vale 200 ms. Em ritmo irregular, conte os QRS do D2 longo (10 s) e multiplique por 6.',
  },
  {
    id: 'eixo', label: 'Eixo', pergunta: 'Como está o eixo do QRS no plano frontal?',
    opcoes: ['Normal (−30° a +90°)', 'Desvio à esquerda (além de −30°)', 'Desvio à direita (além de +90°)'],
    baloes: [
      { lead: 'I', text: 'QRS mais positivo ou mais negativo?' },
      { lead: 'AVF', text: 'QRS mais positivo ou mais negativo?' },
      { lead: 'II', text: 'Se aVF é negativo, D2 decide: positivo = até −30°' },
    ],
    dica: 'D1 + e aVF + = normal. D1 + e aVF − : olhe D2 (positivo = normal; negativo = desvio à esquerda). D1 − e aVF + = desvio à direita.',
  },
  {
    id: 'p', label: 'Onda P', pergunta: 'Como está a onda P?',
    opcoes: ['Normal', 'Ausente ou trocada por ondas f/F', 'Alta e apiculada (sobrecarga atrial direita)', 'Larga e bífida (sobrecarga atrial esquerda)'],
    baloes: [
      { lead: 'II', text: 'Altura até 2,5 mm e duração menor que 120 ms' },
      { lead: 'V1', text: 'Componente negativo final largo = átrio esquerdo' },
    ],
    dica: 'Meça a P em D2: alta (≥ 2,5 mm) = átrio direito; larga (≥ 120 ms) e entalhada = átrio esquerdo.',
  },
  {
    id: 'pr', label: 'PR', pergunta: 'Como está o PR e a condução AV?',
    opcoes: ['PR normal (120 a 200 ms)', 'PR curto (menor que 120 ms)', 'PR longo, mas toda P conduz (BAV 1º grau)', 'Algumas P não conduzem (BAV 2º grau)', 'P e QRS sem relação (BAV total)', 'Não se aplica (sem onda P)'],
    baloes: [{ lead: 'RITMO', text: 'Do início da P ao início do QRS: 3 a 5 quadradinhos. O PR muda? Sobra P sem QRS?' }],
    dica: 'Compare vários batimentos no D2 longo: PR fixo e longo = BAV 1º; P que não conduz = BAV 2º; P e QRS cada um no seu ritmo = BAV total.',
  },
  {
    id: 'qrs', label: 'QRS', pergunta: 'O que você encontra no QRS? (marque tudo o que houver)', multipla: true,
    opcoes: ['Normal', 'Bloqueio de ramo direito', 'Bloqueio de ramo esquerdo', 'Bloqueio divisional anterossuperior', 'Pré-excitação (onda delta)', 'Sobrecarga de VE', 'Onda Q patológica'],
    baloes: [
      { lead: 'V1', text: 'rsR’ = BRD · QS largo = BRE' },
      { lead: 'V6', text: 'R larga e entalhada = BRE · S larga = BRD' },
      { lead: 'AVL', text: 'qR aqui + rS nas inferiores = BDAS' },
      { lead: 'III', text: 'Q larga nas inferiores = área inativa' },
      { lead: 'V2', text: 'Voltagem: S de V1/V2 + R de V5/V6 ≥ 35 mm' },
    ],
    dica: 'Duração primeiro (≥ 120 ms = largo), depois morfologia em V1 e V6, ondas Q, voltagem e o empastamento inicial (delta).',
  },
  {
    id: 'st', label: 'ST-T', pergunta: 'Como estão o segmento ST e a onda T?',
    opcoes: ['Normais', 'Supradesnivelamento de ST', 'Infradesnivelamento de ST', 'T invertida (isquemia)', 'Alteração secundária (ao bloqueio, à pré-excitação ou à HVE)'],
    baloes: [
      { lead: 'V2', text: 'Ponto J acima ou abaixo da linha de base (PR)?' },
      { lead: 'AVF', text: 'T invertida nas inferiores?' },
      { lead: 'I', text: 'ST-T oposto a um QRS largo = secundário' },
    ],
    dica: 'Compare o ponto J com o segmento PR, parede por parede. Em QRS largo, ST-T oposto ao QRS é esperado (secundário).',
  },
  {
    id: 'parede', label: 'Parede', multipla: true, exata: true,
    pergunta: 'Qual parede está acometida? Olhe onde está o supra (e onde está o espelho). Marque todas.',
    opcoes: ['Inferior (D2, D3, aVF)', 'Anterior (V1 a V4)', 'Lateral (D1, aVL, V5, V6)', 'Posterior (infra de V1 a V3 = espelho)'],
    baloes: [
      { lead: 'AVF', text: 'Inferior: D2, D3 e aVF (coronária direita, às vezes circunflexa)' },
      { lead: 'V3', text: 'Anterior: V1 a V4 (descendente anterior)' },
      { lead: 'AVL', text: 'Lateral alta: D1 e aVL. Infra aqui é espelho do inferior' },
      { lead: 'V6', text: 'Lateral baixa: V5 e V6 (circunflexa ou diagonal)' },
      { lead: 'V1', text: 'Infra em V1–V3 com R alta = supra da parede posterior visto pelo avesso' },
    ],
    dica: 'A parede é dada pelas derivações contíguas com supra. O infra do lado oposto (aVL no IAM inferior, V1–V3 no posterior) é imagem em espelho e reforça o diagnóstico. Supra inferior com supra em V1 a V4 sugere DA longa que contorna a ponta.',
  },
  {
    id: 'qtc', label: 'QTc', pergunta: 'Como está o QT corrigido?',
    opcoes: ['Normal', 'Longo', 'Curto'],
    baloes: [
      { lead: 'II', text: 'Do início do QRS ao fim da T' },
      { lead: 'V5', text: 'Confira também aqui e use o maior' },
    ],
    dica: 'QTc normal até ≈ 450 ms (homens) e 470 ms (mulheres); acima de 500 ms o risco de arritmia é alto. Corrija pela FC (Bazett ou Fridericia).',
  },
];

export interface CasoMedidas {
  fc: number;
  /** FC atrial, quando diferente da ventricular. */
  fa?: number;
  pr?: number;
  qrs: number;
  qtc: number;
  eixo: number;
}

export interface CasoEcg {
  n: number;
  /** Arquivo em `public/ecg/casos`. */
  arquivo: string;
  ptbxl: number;
  paciente: string;
  titulo: string;
  /** Respostas aceitas em cada etapa (texto igual ao das opções). `parede` só nos casos com supra/infra. */
  gabarito: Record<Exclude<CasoEtapaId, 'parede'>, string[]> & { parede?: string[] };
  /** Por que essa é a resposta, etapa por etapa. */
  porque: Partial<Record<CasoEtapaId, string>>;
  medidas: CasoMedidas;
  laudo: string;
  conclusao: string;
}

/** Etapas que valem para o caso (a Parede só aparece quando o gabarito a define). */
export function etapasDoCaso(caso: CasoEcg): CasoEtapa[] {
  return CASO_ETAPAS.filter((e) => e.id !== 'parede' || caso.gabarito.parede);
}

const N = 'Normal';
const INF = 'Inferior (D2, D3, aVF)';
const ANT = 'Anterior (V1 a V4)';
const LAT = 'Lateral (D1, aVL, V5, V6)';
const POST = 'Posterior (infra de V1 a V3 = espelho)';
const SUPRA = 'Supradesnivelamento de ST';
const Q_PAT = 'Onda Q patológica';
const S = 'Sinusal';
const FC_N = '50 a 100 bpm';
const EIXO_N = 'Normal (−30° a +90°)';
const EIXO_E = 'Desvio à esquerda (além de −30°)';
const PR_N = 'PR normal (120 a 200 ms)';
const SEM_P = 'Não se aplica (sem onda P)';
const P_AUS = 'Ausente ou trocada por ondas f/F';
const ST_N = 'Normais';
const ST_SEC = 'Alteração secundária (ao bloqueio, à pré-excitação ou à HVE)';

export const CASOS_ECG: CasoEcg[] = [
  {
    n: 1, arquivo: 'caso-01', ptbxl: 151, paciente: 'Homem, 18 anos', titulo: 'ECG normal',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N], st: [ST_N], qtc: [N] },
    porque: {
      ritmo: 'P positiva em D1, D2 e aVF e negativa em aVR. O RR varia um pouco com a respiração (arritmia sinusal), o que é normal no jovem.',
      eixo: 'D1 e aVF positivos: eixo normal (≈ +78°).',
    },
    medidas: { fc: 65, pr: 182, qrs: 96, qtc: 398, eixo: 78 },
    laudo: 'Ritmo sinusal com arritmia sinusal respiratória, FC ≈ 65 bpm. Eixo ≈ +78°. Onda P normal, PR 182 ms. QRS 96 ms com progressão de R normal. ST-T sem alterações. QTc ≈ 398 ms.',
    conclusao: 'ECG dentro dos limites da normalidade.',
  },
  {
    n: 2, arquivo: 'caso-02', ptbxl: 4117, paciente: 'Homem, 39 anos', titulo: 'Fibrilação atrial com resposta ventricular rápida',
    gabarito: { ritmo: ['Fibrilação atrial'], fc: ['Maior que 100 bpm'], eixo: [EIXO_N], p: [P_AUS], pr: [SEM_P], qrs: [N], st: [ST_N], qtc: [N] },
    porque: {
      ritmo: 'Não há onda P organizada e o RR é irregularmente irregular: compare os intervalos entre os QRS no D2 longo.',
      fc: 'Ritmo irregular: conte os QRS do D2 longo (≈ 22 em 10 s) e multiplique por 6.',
    },
    medidas: { fc: 131, qrs: 80, qtc: 399, eixo: 82 },
    laudo: 'Fibrilação atrial com resposta ventricular elevada (FC média ≈ 130 bpm). Eixo ≈ +82°. QRS estreito (80 ms). ST-T sem alterações isquêmicas. QTc ≈ 399 ms.',
    conclusao: 'Fibrilação atrial de alta resposta. Avaliar controle de frequência e anticoagulação (CHA₂DS₂-VA).',
  },
  {
    n: 3, arquivo: 'caso-03', ptbxl: 13015, paciente: 'Homem, 87 anos', titulo: 'Bloqueio de ramo direito',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: ['Bloqueio de ramo direito'], st: [ST_SEC, ST_N], qtc: [N] },
    porque: {
      qrs: 'QRS de 162 ms com rsR’ (orelha de coelho) em V1–V2 e S larga e empastada em D1 e V6.',
      st: 'A T negativa em V1–V2 acompanha o bloqueio (alteração secundária).',
    },
    medidas: { fc: 62, pr: 162, qrs: 162, qtc: 441, eixo: -24 },
    laudo: 'Ritmo sinusal, FC ≈ 62 bpm. Eixo ≈ −24°. PR 162 ms. QRS 162 ms com rsR’ em V1–V2 e S larga em D1 e V6. Alteração de repolarização secundária ao bloqueio. QTc ≈ 441 ms.',
    conclusao: 'Bloqueio completo de ramo direito.',
  },
  {
    n: 4, arquivo: 'caso-04', ptbxl: 191, paciente: 'Homem, 41 anos', titulo: 'BAV de 1º grau, bradicardia sinusal acentuada e sobrecarga de VE',
    gabarito: { ritmo: [S], fc: ['Menor que 50 bpm'], eixo: [EIXO_N], p: [N], pr: ['PR longo, mas toda P conduz (BAV 1º grau)'], qrs: ['Sobrecarga de VE'], st: [ST_N], qtc: [N] },
    porque: {
      fc: 'Só 5 QRS em 10 s: ≈ 30 bpm.',
      pr: 'PR de ≈ 350 ms (quase 2 quadrados grandes), igual em todos os batimentos, e toda P é seguida de QRS.',
      qrs: 'S profunda em V2–V3 e R alta em V4–V5: critério de voltagem para sobrecarga de VE.',
    },
    medidas: { fc: 31, pr: 352, qrs: 106, qtc: 392, eixo: 19 },
    laudo: 'Bradicardia sinusal acentuada, FC ≈ 31 bpm. Eixo ≈ +19°. PR 352 ms, constante, com condução 1:1. QRS 106 ms, com aumento de voltagem nas precordiais. ST-T sem alterações. QTc ≈ 392 ms.',
    conclusao: 'Bradicardia sinusal acentuada, BAV de 1º grau e sobrecarga ventricular esquerda (critério de voltagem). Correlacionar com sintomas e medicações.',
  },
  {
    n: 5, arquivo: 'caso-05', ptbxl: 2145, paciente: 'Mulher, 55 anos', titulo: 'Pré-excitação ventricular (padrão de Wolff-Parkinson-White)',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N, EIXO_E], p: [N], pr: ['PR curto (menor que 120 ms)'], qrs: ['Pré-excitação (onda delta)'], st: [ST_SEC, ST_N], qtc: [N] },
    porque: {
      eixo: 'O eixo fica no limite (≈ −30°); pela pré-excitação, ele não é o critério principal aqui.',
      pr: 'PR de ≈ 100 ms: a P quase encosta no QRS.',
      qrs: 'Subida lenta e empastada da R (onda delta), mais nítida em D1, aVL e V2–V4, e QRS de 132 ms.',
    },
    medidas: { fc: 77, pr: 102, qrs: 132, qtc: 430, eixo: -30 },
    laudo: 'Ritmo sinusal, FC ≈ 77 bpm. PR curto (102 ms). QRS alargado (132 ms) com onda delta, mais evidente em D1, aVL e V2–V4; R dominante em V1–V3. Alteração de repolarização secundária. QTc ≈ 430 ms.',
    conclusao: 'Pré-excitação ventricular (padrão de Wolff-Parkinson-White), com provável via acessória à esquerda.',
  },
  {
    n: 6, arquivo: 'caso-06', ptbxl: 12941, paciente: 'Homem, 61 anos', titulo: 'Infarto inferior antigo (área inativa)',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: ['Onda Q patológica'], st: ['T invertida (isquemia)'], qtc: [N] },
    porque: {
      qrs: 'Q larga em D3 e aVF: área inativa na parede inferior.',
      st: 'T negativa em D3 e aVF, sem supra de ST: infarto antigo, não agudo.',
    },
    medidas: { fc: 53, pr: 178, qrs: 92, qtc: 432, eixo: 0 },
    laudo: 'Ritmo sinusal, FC ≈ 53 bpm. Eixo ≈ 0°. PR 178 ms. QRS 92 ms, com ondas Q em D3 e aVF. Onda T negativa na parede inferior, sem supradesnivelamento de ST. QTc ≈ 432 ms.',
    conclusao: 'Área inativa inferior (infarto inferior antigo), com alteração de repolarização na mesma parede.',
  },
  {
    n: 7, arquivo: 'caso-07', ptbxl: 449, paciente: 'Mulher, 63 anos', titulo: 'Flutter atrial com condução 2:1',
    gabarito: { ritmo: ['Flutter atrial'], fc: ['Maior que 100 bpm'], eixo: [EIXO_N], p: [P_AUS], pr: [SEM_P], qrs: [N], st: [ST_N], qtc: [N, 'Curto'] },
    porque: {
      ritmo: 'Ondas F em serrilhado em D2, D3 e aVF, sem linha de base entre elas, e RR regular.',
      fc: '≈ 175 bpm, regular: com QRS estreito nessa faixa, procure uma onda F escondida no QRS ou na T (condução 2:1).',
      qtc: 'Na taquicardia com ondas F, o QT é difícil de medir; não é o foco deste caso.',
    },
    medidas: { fc: 175, qrs: 72, qtc: 339, eixo: -15 },
    laudo: 'Flutter atrial com condução AV 2:1, FC ventricular ≈ 175 bpm, regular. Ondas F em serrilhado nas derivações inferiores. Eixo ≈ −15°. QRS estreito (72 ms).',
    conclusao: 'Flutter atrial com condução 2:1. Avaliar estabilidade, controle de frequência e anticoagulação.',
  },
  {
    n: 8, arquivo: 'caso-08', ptbxl: 350, paciente: 'Mulher, 80 anos', titulo: 'Bloqueio divisional anterossuperior esquerdo',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_E], p: [N], pr: [PR_N], qrs: ['Bloqueio divisional anterossuperior'], st: [ST_N], qtc: [N] },
    porque: {
      eixo: 'D1 positivo, aVF negativo e D2 também negativo: eixo além de −30° (≈ −53°).',
      qrs: 'qR em D1 e aVL, rS em D2, D3 e aVF, com QRS estreito (90 ms) e eixo além de −45°.',
    },
    medidas: { fc: 71, pr: 164, qrs: 90, qtc: 416, eixo: -53 },
    laudo: 'Ritmo sinusal, FC ≈ 71 bpm. Eixo desviado para a esquerda (≈ −53°). PR 164 ms. QRS 90 ms, com qR em D1 e aVL e rS em D2, D3 e aVF. ST-T sem alterações. QTc ≈ 416 ms.',
    conclusao: 'Bloqueio divisional anterossuperior esquerdo.',
  },
  {
    n: 9, arquivo: 'caso-09', ptbxl: 611, paciente: 'Homem, 63 anos', titulo: 'Bradicardia sinusal',
    gabarito: { ritmo: [S], fc: ['Menor que 50 bpm'], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N], st: [ST_N], qtc: [N] },
    porque: { fc: 'Cerca de 7 quadrados grandes entre dois R: 300 ÷ 7 ≈ 41 bpm.' },
    medidas: { fc: 41, pr: 182, qrs: 102, qtc: 384, eixo: 23 },
    laudo: 'Ritmo sinusal, FC ≈ 41 bpm. Eixo ≈ +23°. Onda P normal, PR 182 ms. QRS 102 ms. ST-T sem alterações. QTc ≈ 384 ms.',
    conclusao: 'Bradicardia sinusal. Restante do traçado normal.',
  },
  {
    n: 10, arquivo: 'caso-10', ptbxl: 279, paciente: 'Homem, mais de 89 anos', titulo: 'Bloqueio de ramo esquerdo e taquicardia sinusal',
    gabarito: { ritmo: [S], fc: ['Maior que 100 bpm'], eixo: [EIXO_E], p: [N], pr: [PR_N], qrs: ['Bloqueio de ramo esquerdo'], st: [ST_SEC], qtc: [N, 'Longo'] },
    porque: {
      eixo: 'D1 positivo, aVF e D2 negativos: ≈ −39°.',
      qrs: 'QRS de 160 ms, R larga e entalhada em D1, aVL e V6, sem q septal, e QS profundo em V1–V3.',
      st: 'ST-T oposto ao QRS em todas as derivações: alteração secundária, esperada no BRE.',
      qtc: 'Com QRS largo, o QTc superestima a repolarização; não é o achado principal.',
    },
    medidas: { fc: 115, pr: 168, qrs: 160, qtc: 461, eixo: -39 },
    laudo: 'Taquicardia sinusal, FC ≈ 115 bpm. Eixo desviado para a esquerda (≈ −39°). PR 168 ms. QRS 160 ms com morfologia de bloqueio de ramo esquerdo. Alteração de repolarização secundária.',
    conclusao: 'Bloqueio completo de ramo esquerdo e taquicardia sinusal. BRE novo, com dor torácica, pede critérios de Sgarbossa modificados e contexto clínico.',
  },
  {
    n: 11, arquivo: 'caso-11', ptbxl: 10505, paciente: 'Mulher, 25 anos', titulo: 'BAV de 2º grau Mobitz I (Wenckebach 3:2)',
    gabarito: { ritmo: [S], fc: [FC_N, 'Menor que 50 bpm'], eixo: [EIXO_N], p: [N], pr: ['Algumas P não conduzem (BAV 2º grau)'], qrs: [N], st: [ST_N], qtc: [N, 'Longo'] },
    porque: {
      ritmo: 'As P são sinusais e regulares (uma a cada ≈ 0,8 s, ≈ 76 bpm): o problema é a condução, não a origem.',
      fc: 'Os QRS vêm em pares (RR de 0,92 s e 1,48 s, alternando): FC ventricular média ≈ 52 bpm.',
      pr: 'Em cada grupo, o 1º PR mede ≈ 160 ms, o 2º ≈ 320 ms e a 3ª P fica sem QRS; depois o ciclo recomeça. PR que aumenta até uma P bloquear = Wenckebach. O banco de origem rotulou este ECG como BAV total, mas medindo P a P vê-se que o PR tem relação fixa com o ciclo: não é dissociação.',
      qrs: 'QRS estreito (82 ms), como é típico no Mobitz I (bloqueio no nó AV).',
      qtc: 'Com RR alternando, o QTc automático (≈ 537 ms) é pouco confiável; não é o foco deste caso.',
    },
    medidas: { fc: 52, fa: 76, qrs: 82, qtc: 537, eixo: 59 },
    laudo: 'Ritmo sinusal, FC atrial ≈ 76 bpm. Condução AV 3:2 com prolongamento progressivo do PR (≈ 160 → 320 ms) até uma onda P bloqueada, gerando batimentos agrupados em pares; FC ventricular média ≈ 52 bpm. Eixo ≈ +59°. QRS estreito (82 ms). ST-T sem alterações.',
    conclusao: 'Bloqueio atrioventricular de 2º grau Mobitz I (Wenckebach), condução 3:2. Batimentos agrupados em pares são uma pista clássica de Wenckebach.',
  },
  {
    n: 12, arquivo: 'caso-12', ptbxl: 4199, paciente: 'Homem, 85 anos', titulo: 'Sobrecarga ventricular esquerda',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: ['Sobrecarga de VE'], st: [ST_N, ST_SEC], qtc: [N] },
    porque: {
      qrs: 'S muito profunda em V1–V3 e R alta em V4: a soma passa com folga dos 35 mm de Sokolow-Lyon.',
    },
    medidas: { fc: 77, pr: 148, qrs: 94, qtc: 439, eixo: 32 },
    laudo: 'Ritmo sinusal, FC ≈ 77 bpm. Eixo ≈ +32°. PR 148 ms. QRS 94 ms, com aumento importante de voltagem nas precordiais (S profunda em V1–V3, R alta em V4). QTc ≈ 439 ms.',
    conclusao: 'Sobrecarga ventricular esquerda (critério de voltagem).',
  },
  {
    n: 13, arquivo: 'caso-13', ptbxl: 7889, paciente: 'Mulher, 74 anos', titulo: 'Taquicardia supraventricular',
    gabarito: { ritmo: ['Taquicardia supraventricular'], fc: ['Maior que 100 bpm'], eixo: [EIXO_N], p: [P_AUS], pr: [SEM_P], qrs: [N], st: ['Infradesnivelamento de ST', ST_N], qtc: [N] },
    porque: {
      ritmo: 'Taquicardia regular de QRS estreito a ≈ 160 bpm, sem P sinusal antes do QRS e sem serrilhado.',
      st: 'Há infra de ST em algumas derivações, comum durante a taquicardia; reavalie após a reversão.',
    },
    medidas: { fc: 160, qrs: 82, qtc: 393, eixo: -12 },
    laudo: 'Taquicardia regular de QRS estreito (82 ms), FC ≈ 160 bpm, sem onda P sinusal visível. Eixo ≈ −12°. Infradesnivelamento de ST em algumas derivações durante a taquicardia.',
    conclusao: 'Taquicardia supraventricular (provável reentrada AV). Se estável, manobra vagal e adenosina; se instável, cardioversão.',
  },
  {
    n: 14, arquivo: 'caso-14', ptbxl: 8032, paciente: 'Homem, 59 anos', titulo: 'QT longo',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N, 'Onda Q patológica'], st: [ST_N], qtc: ['Longo'] },
    porque: {
      qtc: 'QT de ≈ 500 ms com FC de 79 bpm: QTc ≈ 548 ms (Fridericia), bem acima de 500.',
    },
    medidas: { fc: 79, pr: 154, qrs: 98, qtc: 548, eixo: -9 },
    laudo: 'Ritmo sinusal, FC ≈ 79 bpm. Eixo ≈ −9°. PR 154 ms. QRS 98 ms. Onda T alargada e QT prolongado (QT ≈ 500 ms; QTc ≈ 548 ms).',
    conclusao: 'Intervalo QT prolongado (QTc acima de 500 ms). Revisar medicações e eletrólitos (potássio, magnésio, cálcio).',
  },
  {
    n: 15, arquivo: 'caso-15', ptbxl: 6785, paciente: 'Homem, 51 anos', titulo: 'Isquemia anterior em evolução e infarto inferior antigo',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: ['Onda Q patológica'], st: ['T invertida (isquemia)', 'Supradesnivelamento de ST'], parede: [ANT], qtc: [N, 'Longo'] },
    porque: {
      qrs: 'Q em D3 e aVF: área inativa inferior.',
      st: 'ST discretamente elevado com T negativa, profunda e simétrica em V2–V4: lesão e isquemia anterior em evolução (lembra o padrão de Wellens).',
    },
    medidas: { fc: 67, pr: 166, qrs: 110, qtc: 454, eixo: -16 },
    laudo: 'Ritmo sinusal, FC ≈ 67 bpm. Eixo ≈ −16°. PR 166 ms. QRS 110 ms, com ondas Q em D3 e aVF. Supradesnivelamento discreto de ST com ondas T negativas e simétricas em V2–V4. QTc ≈ 454 ms.',
    conclusao: 'Alteração isquêmica anterosseptal em evolução e área inativa inferior. Correlacionar com clínica e troponina; T profunda em V2–V3 pode indicar lesão crítica da DA.',
  },
  {
    n: 16, arquivo: 'caso-16', ptbxl: 532, paciente: 'Mulher, 73 anos', titulo: 'IAM com supra de ST de parede inferior',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_E, EIXO_N], p: [N], pr: [PR_N], qrs: [Q_PAT, 'Bloqueio divisional anterossuperior'], st: [SUPRA], parede: [INF], qtc: [N] },
    porque: {
      eixo: 'Eixo ≈ −66°: D2, D3 e aVF são negativos, mas aqui por causa das ondas Q/QS da área inferior, não por BDAS.',
      qrs: 'QS em D3 e aVF e Q em D2: necrose inferior já estabelecida.',
      st: 'ST elevado e convexo em D2, D3 e aVF (≈ 2 a 2,5 mm), com infra em aVL e discreto infra de V2 a V6.',
      parede: 'Supra em D2, D3 e aVF = parede inferior. O infra em aVL é a imagem em espelho, que reforça que o supra é isquêmico. D3 maior que D2 aponta para a coronária direita.',
    },
    medidas: { fc: 78, pr: 152, qrs: 98, qtc: 384, eixo: -66 },
    laudo: 'Ritmo sinusal, FC ≈ 78 bpm. Eixo ≈ −66°. PR 152 ms. QRS 98 ms com ondas Q/QS em D2, D3 e aVF. Supradesnivelamento de ST em D2, D3 e aVF (maior em D3), com infradesnivelamento recíproco em aVL e discreto infra de V2 a V6. QTc ≈ 384 ms.',
    conclusao: 'Infarto de parede inferior com supra de ST e ondas Q (provavelmente recente). Em paciente com dor, é IAM com supra até prova em contrário: reperfusão imediata. Fazer V3R e V4R para ver o ventrículo direito.',
  },
  {
    n: 17, arquivo: 'caso-17', ptbxl: 1063, paciente: 'Homem, 69 anos', titulo: 'IAM com supra de ST anterior extenso e inferior',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N, Q_PAT], st: [SUPRA], parede: [ANT, INF], qtc: [N] },
    porque: {
      qrs: 'QRS de 112 ms, ainda sem Q bem formada: o supra domina o traçado (fase hiperaguda).',
      st: 'Supra enorme e convexo de V1 a V4 (chega a ≈ 22 mm em V3, em "lápide"), e supra de ≈ 4 mm em D2, D3 e aVF. Infra em aVR e aVL.',
      parede: 'Supra de V1 a V4 = parede anterior; supra também em D2, D3 e aVF = inferior. As duas juntas costumam ser uma descendente anterior longa, que dá a volta na ponta do coração.',
    },
    medidas: { fc: 88, pr: 136, qrs: 112, qtc: 425, eixo: 68 },
    laudo: 'Ritmo sinusal, FC ≈ 88 bpm. Eixo ≈ +68°. PR 136 ms. QRS 112 ms. Supradesnivelamento de ST acentuado e convexo de V1 a V4 (máximo em V3) e em D2, D3 e aVF, com infradesnivelamento em aVR e aVL. QTc ≈ 425 ms.',
    conclusao: 'IAM com supra de ST anterior extenso e inferior, em fase aguda (provável oclusão de descendente anterior longa). Emergência: reperfusão imediata, de preferência angioplastia primária.',
  },
  {
    n: 18, arquivo: 'caso-18', ptbxl: 19067, paciente: 'Homem, 59 anos', titulo: 'Infarto anterior com supra de ST e ondas QS',
    gabarito: { ritmo: [S], fc: [FC_N], eixo: [EIXO_E, EIXO_N], p: [N], pr: [PR_N], qrs: [Q_PAT], st: [SUPRA], parede: [ANT], qtc: [N] },
    porque: {
      eixo: 'Baixa voltagem nos membros deixa o eixo difícil de medir (≈ −40° pelo algoritmo).',
      qrs: 'QS profundo de V1 a V4: não há R, a parede anterior já perdeu músculo.',
      st: 'ST elevado e convexo de V2 a V4 (≈ 3,5 a 5 mm), em cima do QS.',
      parede: 'Supra e QS de V1 a V4 = parede anterior (descendente anterior). Membros sem supra relevante.',
    },
    medidas: { fc: 65, pr: 160, qrs: 102, qtc: 427, eixo: -40 },
    laudo: 'Ritmo sinusal, FC ≈ 65 bpm. Baixa voltagem no plano frontal; eixo ≈ −40°. PR 160 ms. QRS 102 ms com complexos QS de V1 a V4. Supradesnivelamento de ST convexo de V2 a V4. QTc ≈ 427 ms.',
    conclusao: 'Infarto anterior (anterosseptal) com supra de ST e ondas QS. Se há dor recente, tratar como IAM com supra; supra que persiste semanas depois com QS sugere aneurisma de ventrículo esquerdo — comparar com ECG anterior.',
  },
  {
    n: 19, arquivo: 'caso-19', ptbxl: 2993, paciente: 'Mulher, 85 anos', titulo: 'IAM inferolateral com extensão posterior',
    gabarito: { ritmo: [S], fc: [FC_N, 'Menor que 50 bpm'], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N], st: [SUPRA, 'Infradesnivelamento de ST'], parede: [INF, LAT, POST], qtc: ['Longo'] },
    porque: {
      fc: 'FC ≈ 51 bpm, no limite da bradicardia (comum no IAM inferior, por reflexo vagal).',
      st: 'Há os dois: supra em D2, D3, aVF, V5 e V6 e infra de V1 a V3 (≈ 2 a 3 mm).',
      parede: 'Supra em D2, D3 e aVF = inferior; em V5 e V6 = lateral. O infra de V1 a V3 é o supra da parede posterior visto de frente (espelho). Juntas, costumam ser uma coronária direita dominante ou a circunflexa.',
      qtc: 'QTc ≈ 544 ms: longo.',
    },
    medidas: { fc: 51, pr: 160, qrs: 90, qtc: 544, eixo: 0 },
    laudo: 'Ritmo sinusal, FC ≈ 51 bpm. Eixo ≈ 0°. PR 160 ms. QRS 90 ms. Supradesnivelamento de ST em D2, D3, aVF, V5 e V6. Infradesnivelamento de ST de V1 a V3. QTc ≈ 544 ms.',
    conclusao: 'IAM com supra de ST inferolateral com extensão posterior (infra de V1 a V3 = espelho). Reperfusão imediata; derivações V7–V9 confirmam a parede posterior. QT longo.',
  },
];

export const CASOS_CREDITO = 'Traçados reais do banco PTB-XL (Wagner et al., Scientific Data 2020; PhysioNet), licença CC BY 4.0. Medidas do PTB-XL+ (12SL).';
