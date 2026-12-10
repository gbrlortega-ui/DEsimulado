/**
 * Casos reais de ECG para o aluno analisar e laudar.
 *
 * Traçados do banco PTB-XL (Wagner et al., Scientific Data 2020; PhysioNet, licença CC BY 4.0),
 * reamostrados a 200 Hz em `public/ecg/casos/caso-NN.json` (1 mV = 80 unidades). As medidas vêm do
 * PTB-XL+ (algoritmo 12SL) e o gabarito foi conferido no traçado. Legendas e laudos têm texto próprio.
 */

export type CasoEtapaId = 'tecnica' | 'ritmo' | 'fc' | 'eixo' | 'p' | 'pr' | 'qrs' | 'st' | 't' | 'parede' | 'qtc';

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
    id: 'tecnica', label: 'Técnica', pergunta: 'O traçado é confiável para interpretar?',
    opcoes: ['Boa qualidade', 'Artefato leve, sem impedir a análise', 'Eletrodos dos braços trocados', 'Calibração fora do padrão'],
    baloes: [
      { lead: 'RITMO', text: 'A linha de base é estável? Há tremor, salto ou oscilação?' },
      { lead: 'I', text: 'P e QRS positivos? Se tudo for negativo, pense em braços trocados' },
      { lead: 'AVR', text: 'P e QRS deveriam ser negativos aqui' },
    ],
    dica: 'Confira a identificação, as 12 derivações e a calibração: o pulso no início de cada linha deve ter 10 mm (1 mV), com papel a 25 mm/s. Depois procure artefatos e troca de eletrodos.',
  },
  {
    id: 'ritmo', label: 'Ritmo', pergunta: 'Qual é o ritmo de base (o que comanda os átrios)?',
    opcoes: ['Sinusal', 'Fibrilação atrial', 'Flutter atrial', 'Taquicardia supraventricular', 'Ritmo atrial ectópico', 'Ritmo juncional'],
    baloes: [
      { lead: 'RITMO', text: 'Há P antes de cada QRS? Os RR são iguais?' },
      { lead: 'II', text: 'Sinusal: P positiva em D2' },
      { lead: 'AVR', text: 'Sinusal: P negativa em aVR' },
      { lead: 'AVF', text: 'Linha de base reta ou em serrilhado (ondas F)? Veja D2, D3 e aVF' },
      { lead: 'V1', text: 'Ondas f (tremor irregular) aparecem bem em V1' },
    ],
    dica: 'P positiva em D1, D2 e aVF e negativa em aVR = sinusal. P negativa em D2, D3 e aVF, com PR normal = atrial ectópico. Sem P e RR irregular = FA. Serrilhado regular = flutter.',
  },
  {
    id: 'fc', label: 'FC', pergunta: 'Qual é a frequência ventricular?',
    opcoes: ['Menor que 50 bpm', '50 a 99 bpm', '100 bpm ou mais'],
    baloes: [{ lead: 'RITMO', text: '300 ÷ quadrados grandes entre dois R. Ritmo irregular: QRS em 10 s × 6' }],
    dica: 'Ritmo regular: 300 ÷ quadrados grandes ou, com mais precisão, 1500 ÷ quadradinhos entre dois R. Normal em vigília: 50 a 99 bpm (SBC 2022). Em ritmo irregular, conte os QRS do D2 longo (10 s) e multiplique por 6.',
  },
  {
    id: 'eixo', label: 'Eixo', pergunta: 'Como está o eixo do QRS no plano frontal?',
    opcoes: ['Normal (−30° a +90°)', 'Desvio à esquerda (além de −30°)', 'Desvio à direita (além de +90°)', 'Desvio extremo (entre −90° e ±180°)'],
    baloes: [
      { lead: 'I', text: 'QRS mais positivo ou mais negativo?' },
      { lead: 'AVF', text: 'QRS mais positivo ou mais negativo?' },
      { lead: 'II', text: 'Se aVF é negativo, D2 decide: positivo = até −30°' },
    ],
    dica: 'D1 + e aVF + = normal. D1 + e aVF − : olhe D2 (positivo = normal; negativo = desvio à esquerda). D2 isoelétrico ≈ −30°. D1 − e aVF + = desvio à direita. D1 − e aVF − = desvio extremo.',
  },
  {
    id: 'p', label: 'Onda P', pergunta: 'Como está a onda P?',
    opcoes: ['Normal', 'Ausente ou trocada por ondas f/F', 'Alta e apiculada (sobrecarga atrial direita)', 'Larga e bífida em D2 ou negativa e profunda em V1 (sobrecarga atrial esquerda)', 'Negativa em D2, D3 e aVF (origem ectópica)'],
    baloes: [
      { lead: 'II', text: 'Altura até 2,5 mm e duração até 110 ms' },
      { lead: 'V1', text: 'Componente negativo final largo = átrio esquerdo' },
    ],
    dica: 'Meça a P em D2 (normal: até 2,5 mm e até 110 ms): alta (> 2,5 mm) e apiculada = átrio direito; larga (≥ 120 ms) e entalhada = átrio esquerdo. Em V1, componente negativo final de 1 mm × 40 ms ou mais (índice de Morris) também aponta para o átrio esquerdo.',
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
    dica: 'Duração primeiro (≥ 120 ms = largo), depois morfologia em V1 e V6, ondas Q em derivações contíguas, voltagem, empastamento inicial (delta) e progressão da R: deve crescer de V1 a V4, com transição em V3–V4.',
  },
  {
    id: 'st', label: 'ST', pergunta: 'Como está o segmento ST?',
    opcoes: ['Sem desnivelamento significativo', 'Supradesnivelamento de ST', 'Infradesnivelamento de ST', 'Desnivelamento secundário (ao bloqueio, à pré-excitação ou à HVE)'],
    baloes: [
      { lead: 'V2', text: 'Ponto J acima ou abaixo da linha de base (PR)?' },
      { lead: 'AVF', text: 'ST nas inferiores: compare com D2 e D3' },
      { lead: 'I', text: 'ST oposto a um QRS largo = secundário' },
      { lead: 'V5', text: 'E nas laterais (V5 e V6): ST desnivelado?' },
    ],
    dica: 'Compare o ponto J com o segmento PR, parede por parede: inferior (D2, D3, aVF), septal (V1–V2), anterior (V3–V4) e lateral (D1, aVL, V5–V6). Em QRS largo, ST oposto ao QRS é esperado (secundário).',
  },
  {
    id: 't', label: 'Onda T', pergunta: 'Como está a onda T?',
    opcoes: ['Normal', 'Invertida (isquemia)', 'Alta', 'Achatada', 'Secundária (ao bloqueio, à pré-excitação ou à HVE)', 'Fundida ao supra de ST', 'Encoberta pelas ondas F'],
    baloes: [
      { lead: 'II', text: 'T positiva, assimétrica e na direção do QRS?' },
      { lead: 'AVR', text: 'T negativa aqui é normal' },
      { lead: 'V3', text: 'Altura, largura e simetria: alta? invertida?' },
      { lead: 'V5', text: 'Acompanha o QRS ou aponta para o lado oposto?' },
    ],
    dica: 'A T normal é assimétrica e acompanha o QRS (negativa em aVR; pode ser negativa em V1 e D3). Negativa e simétrica = isquemia; alta, estreita e apiculada = hipercalemia; achatada = hipocalemia ou inespecífica; oposta a um QRS largo = secundária.',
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
  /** Balões próprios do caso, quando o achado está fora das derivações padrão da etapa. */
  baloes?: Partial<Record<CasoEtapaId, Balao[]>>;
  medidas: CasoMedidas;
  laudo: string;
  conclusao: string;
}

/** Etapas que valem para o caso (a Parede só aparece quando o gabarito a define). */
export function etapasDoCaso(caso: CasoEcg): CasoEtapa[] {
  return CASO_ETAPAS.filter((e) => e.id !== 'parede' || caso.gabarito.parede);
}

/** Onde olhar em cada etapa: os balões do caso, se houver, ou os padrão da etapa. */
export function baloesDaEtapa(caso: CasoEcg, etapa: CasoEtapa): Balao[] {
  return caso.baloes?.[etapa.id] ?? etapa.baloes;
}

/** Explicação da etapa: a do caso ou, na falta dela, uma feita com as medidas do traçado. */
export function explicacaoDaEtapa(caso: CasoEcg, id: CasoEtapaId): string {
  if (caso.porque[id]) return caso.porque[id]!;
  const m = caso.medidas;
  const eixo = `${m.eixo > 0 ? '+' : m.eixo < 0 ? '−' : ''}${Math.abs(m.eixo)}°`;
  const limite = caso.paciente.startsWith('Mulher') ? 470 : 450;
  switch (id) {
    case 'tecnica': return 'Calibração padrão, D1 positivo e aVR negativo e linha de base estável o bastante para todas as medidas.';
    case 'ritmo': return 'P positiva em D2 e negativa em aVR, uma antes de cada QRS, com PR constante.';
    case 'fc': return `FC ≈ ${m.fc} bpm, medida no D2 longo.`;
    case 'eixo': return `Eixo ≈ ${eixo}, pela polaridade do QRS em D1, aVF e D2.`;
    case 'p': return m.pr ? 'Em D2, a P é positiva, com até 2,5 mm de altura e duração normal.' : 'Não há onda P organizada antes dos QRS.';
    case 'pr': return m.pr ? `PR ≈ ${m.pr} ms, igual em todos os batimentos, e toda P conduz.` : 'Sem onda P definida, não há PR para medir.';
    case 'qrs': return `QRS de ${m.qrs} ms, sem bloqueio de ramo, onda Q patológica ou critério de voltagem.`;
    case 'st': return 'O ponto J fica praticamente na linha de base em todas as paredes.';
    case 't': return 'T positiva nas derivações de QRS positivo e negativa em aVR, de altura normal.';
    case 'qtc': return `QTc ≈ ${m.qtc} ms (limite de ${limite} ms para ${limite === 470 ? 'mulher' : 'homem'}).`;
    default: return '';
  }
}

const N = 'Normal';
const INF = 'Inferior (D2, D3, aVF)';
const ANT = 'Anterior (V1 a V4)';
const LAT = 'Lateral (D1, aVL, V5, V6)';
const POST = 'Posterior (infra de V1 a V3 = espelho)';
const SUPRA = 'Supradesnivelamento de ST';
const Q_PAT = 'Onda Q patológica';
const S = 'Sinusal';
const P_SAD = 'Alta e apiculada (sobrecarga atrial direita)';
const P_SAE = 'Larga e bífida em D2 ou negativa e profunda em V1 (sobrecarga atrial esquerda)';
const P_ECT = 'Negativa em D2, D3 e aVF (origem ectópica)';
const SVE = 'Sobrecarga de VE';
const FC_N = '50 a 99 bpm';
const EIXO_N = 'Normal (−30° a +90°)';
const EIXO_E = 'Desvio à esquerda (além de −30°)';
const PR_N = 'PR normal (120 a 200 ms)';
const SEM_P = 'Não se aplica (sem onda P)';
const P_AUS = 'Ausente ou trocada por ondas f/F';
const ST_N = 'Sem desnivelamento significativo';
const ST_SEC = 'Desnivelamento secundário (ao bloqueio, à pré-excitação ou à HVE)';
const T_SEC = 'Secundária (ao bloqueio, à pré-excitação ou à HVE)';
const T_INV = 'Invertida (isquemia)';
const T_FUS = 'Fundida ao supra de ST';
const TEC_OK = 'Boa qualidade';
const TEC_ART = 'Artefato leve, sem impedir a análise';

// Balões reaproveitados nos casos (orientam o olhar sem dar a resposta).
const B_V1: Balao = { lead: 'V1', text: 'rsR’ = BRD · QS largo = BRE' };
const B_V6: Balao = { lead: 'V6', text: 'R larga e entalhada = BRE · S larga = BRD' };
const B_AVL: Balao = { lead: 'AVL', text: 'qR aqui + rS nas inferiores = BDAS' };
const B_III: Balao = { lead: 'III', text: 'Q larga nas inferiores = área inativa' };
const B_QRS_INF: Balao[] = [B_V1, B_V6, B_AVL, B_III, { lead: 'AVF', text: 'A Q se repete aqui? Só vale em derivações contíguas' }];
const B_ST_V2: Balao = { lead: 'V2', text: 'Ponto J acima ou abaixo da linha de base (PR)?' };
const B_ST_AVF: Balao = { lead: 'AVF', text: 'ST nas inferiores: compare com D2 e D3' };
const B_ST_AVL: Balao = { lead: 'AVL', text: 'É o espelho de D3: o ST vai para o lado oposto?' };
const B_ST_V3: Balao = { lead: 'V3', text: 'Meça o ponto J e veja a forma do ST: côncavo ou convexo?' };
const B_ST_V4: Balao = { lead: 'V4', text: 'O achado continua em V4? Até onde vai?' };
const B_ST_SEC: Balao[] = [
  { lead: 'I', text: 'O ST aponta para o lado oposto ao QRS?' },
  B_ST_V2,
  { lead: 'V6', text: 'Repita aqui: ST oposto a QRS alargado = secundário' },
];

const B_T_SEC: Balao[] = [
  { lead: 'I', text: 'A T aponta para o lado oposto ao fim do QRS?' },
  { lead: 'V1', text: 'E aqui, a T é oposta ao fim do QRS?' },
  { lead: 'V6', text: 'Repita aqui: T oposta a QRS alargado = secundária' },
];
const B_T_ANT: Balao[] = [
  { lead: 'V2', text: 'A T termina positiva ou negativa?' },
  { lead: 'V3', text: 'Simétrica ou assimétrica? Qual a profundidade ou a altura?' },
  { lead: 'V4', text: 'O achado se repete aqui?' },
];
const B_T_INF: Balao[] = [
  { lead: 'II', text: 'T positiva ou negativa?' },
  { lead: 'III', text: 'T positiva ou negativa? Sozinha aqui, pode ser normal' },
  { lead: 'AVF', text: 'Repete D2 e D3? Derivações contíguas dão valor ao achado' },
  { lead: 'V3', text: 'Compare com a T das precordiais' },
];

export const CASOS_ECG: CasoEcg[] = [
  {
    n: 1, arquivo: 'caso-01', ptbxl: 151, paciente: 'Homem, 18 anos', titulo: 'ECG normal',
    gabarito: { tecnica: [TEC_OK], ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N], st: [ST_N], t: [N], qtc: [N] },
    porque: {
      ritmo: 'P positiva em D1, D2 e aVF e negativa em aVR. O RR varia um pouco com a respiração (arritmia sinusal), o que é normal no jovem.',
      eixo: 'D1 e aVF positivos: eixo normal (≈ +78°).',
      t: 'T positiva em D2 e nas precordiais, assimétrica, e negativa em aVR: normal.',
      qrs: 'QRS de 96 ms, sem bloqueio nem Q patológica. A S de V2 é funda (≈ 25 mm), mas critério de voltagem isolado não vale em jovem: é variação normal.',
    },
    medidas: { fc: 65, pr: 182, qrs: 96, qtc: 398, eixo: 78 },
    laudo: 'Ritmo sinusal com arritmia sinusal respiratória, FC ≈ 65 bpm. Eixo ≈ +78°. Onda P normal, PR 182 ms. QRS 96 ms com progressão de R normal. ST e T sem alterações. QTc ≈ 398 ms.',
    conclusao: 'ECG dentro dos limites da normalidade.',
  },
  {
    n: 2, arquivo: 'caso-02', ptbxl: 4117, paciente: 'Homem, 39 anos', titulo: 'Fibrilação atrial com resposta ventricular rápida',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: ['Fibrilação atrial'], fc: ['100 bpm ou mais'], eixo: [EIXO_N], p: [P_AUS], pr: [SEM_P], qrs: [N], st: [ST_N], t: [N], qtc: [N] },
    porque: {
      ritmo: 'Não há onda P organizada e o RR é irregularmente irregular: compare os intervalos entre os QRS no D2 longo.',
      fc: 'Ritmo irregular: conte os QRS do D2 longo (≈ 22 em 10 s) e multiplique por 6.',
    },
    medidas: { fc: 131, qrs: 80, qtc: 399, eixo: 82 },
    laudo: 'Fibrilação atrial com resposta ventricular elevada (FC média ≈ 130 bpm). Eixo ≈ +82°. QRS estreito (80 ms). ST e T sem alterações isquêmicas. QTc ≈ 399 ms.',
    conclusao: 'Fibrilação atrial de alta resposta. Avaliar controle de frequência e anticoagulação (CHA₂DS₂-VA).',
  },
  {
    n: 3, arquivo: 'caso-03', ptbxl: 13015, paciente: 'Homem, 87 anos', titulo: 'Bloqueio de ramo direito',
    gabarito: { tecnica: [TEC_ART], ritmo: [S], fc: [FC_N], eixo: [EIXO_N, EIXO_E], p: [N], pr: [PR_N], qrs: ['Bloqueio de ramo direito'], st: [ST_N, ST_SEC], t: [T_SEC, N], qtc: [N] },
    porque: {
      tecnica: 'A linha de base desce no fim de V6 (oscilação). Os batimentos anteriores permitem a análise.',
      qrs: 'QRS de 162 ms com rsR’ (orelha de coelho) em V1–V2 e S larga e empastada em D1 e V6.',
      st: 'Terminado o QRS largo, o ST volta à linha de base. Não confunda a S empastada de D1 e V6 com infra.',
      t: 'A T fica oposta ao fim do QRS: positiva em D1 e V6, onde há S larga, e achatada em V1, onde o QRS termina positivo. É alteração secundária ao bloqueio.',
      eixo: 'No BRD, avalie o eixo pela primeira metade do QRS, antes da S empastada: ali D1 e D2 são positivos (≈ −24°, normal). Com o QRS inteiro, D2 fica negativo; por isso o desvio à esquerda também é aceito.',
    },
    baloes: {
      st: B_ST_SEC,
      tecnica: [{ lead: 'RITMO', text: 'A linha de base é estável? Há tremor, salto ou oscilação?' }, { lead: 'I', text: 'P e QRS positivos? Há tremor na linha de base?' }, { lead: 'AVR', text: 'P e QRS deveriam ser negativos aqui' }, { lead: 'V6', text: 'A linha de base fica no mesmo nível, sem tremor?' }],
      t: B_T_SEC,
    },
    medidas: { fc: 62, pr: 162, qrs: 162, qtc: 441, eixo: -24 },
    laudo: 'Ritmo sinusal, FC ≈ 62 bpm. Eixo ≈ −24°. PR 162 ms. QRS 162 ms com rsR’ em V1–V2 e S larga em D1 e V6. Alteração de repolarização secundária ao bloqueio. QTc ≈ 441 ms.',
    conclusao: 'Bloqueio completo de ramo direito.',
  },
  {
    n: 4, arquivo: 'caso-04', ptbxl: 191, paciente: 'Homem, 41 anos', titulo: 'BAV de 1º grau, bradicardia sinusal acentuada e sobrecarga de VE',
    gabarito: { tecnica: [TEC_OK], ritmo: [S], fc: ['Menor que 50 bpm'], eixo: [EIXO_N], p: [N], pr: ['PR longo, mas toda P conduz (BAV 1º grau)'], qrs: ['Sobrecarga de VE'], st: [ST_N], t: [N, 'Alta'], qtc: [N] },
    porque: {
      fc: 'Só 5 QRS em 10 s: ≈ 30 bpm.',
      pr: 'PR de ≈ 350 ms (quase 2 quadrados grandes), igual em todos os batimentos, e toda P é seguida de QRS.',
      qrs: 'S de ≈ 8 mm em V1 e ≈ 19 mm em V2, com R de ≈ 34 mm em V5: a soma passa dos 35 mm (Sokolow-Lyon), critério de voltagem para sobrecarga de VE.',
      t: 'T alta de V2 a V5 (até ≈ 20 mm), mas de base larga, comum na bradicardia com voltagem aumentada. Na hipercalemia ela é estreita e em tenda; na dúvida, dose o potássio.',
    },
    baloes: {
      qrs: [
        B_V1, B_V6, B_AVL,
        { lead: 'V2', text: 'Quantos mm tem a S mais funda (V1 ou V2)?' },
        { lead: 'V5', text: 'Some com a R de V5 ou V6: passa de 35 mm?' },
      ],
      t: [{ lead: 'II', text: 'T positiva, assimétrica e na direção do QRS?' }, { lead: 'V3', text: 'Quantos mm de altura?' }, { lead: 'V4', text: 'Base larga ou estreita (em tenda)?' }],
    },
    medidas: { fc: 31, pr: 352, qrs: 106, qtc: 392, eixo: 19 },
    laudo: 'Bradicardia sinusal acentuada, FC ≈ 31 bpm. Eixo ≈ +19°. PR 352 ms, constante, com condução 1:1. QRS 106 ms, com aumento de voltagem nas precordiais. ST sem desnivelamento. T alta, de base larga, de V2 a V5. QTc ≈ 392 ms.',
    conclusao: 'Bradicardia sinusal acentuada, BAV de 1º grau e sobrecarga ventricular esquerda (critério de voltagem). Correlacionar com sintomas e medicações.',
  },
  {
    n: 5, arquivo: 'caso-05', ptbxl: 2145, paciente: 'Mulher, 55 anos', titulo: 'Pré-excitação ventricular (padrão de Wolff-Parkinson-White)',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: [S], fc: [FC_N], eixo: [EIXO_N, EIXO_E], p: [N], pr: ['PR curto (menor que 120 ms)'], qrs: ['Pré-excitação (onda delta)'], st: [ST_SEC, ST_N], t: [T_SEC], qtc: [N] },
    porque: {
      eixo: 'O eixo fica no limite (≈ −30°); pela pré-excitação, ele não é o critério principal aqui.',
      pr: 'PR de ≈ 100 ms: a P quase encosta no QRS.',
      qrs: 'Subida lenta e empastada da R (onda delta), mais nítida em D1, aVL e V2–V4, e QRS de 132 ms. A negativa em D3 é delta negativa, não Q de infarto.',
      st: 'Infra de ST de ≈ 1 a 2 mm em D1 e aVL, oposto ao QRS pré-excitado: secundário, não isquemia.',
      t: 'T negativa em D1 e aVL, onde o QRS é positivo, e positiva em D3, onde é negativo: secundária à pré-excitação.',
    },
    baloes: {
      qrs: [
        { lead: 'I', text: 'A R sobe reta ou começa lenta e empastada (delta)?' },
        { lead: 'AVL', text: 'Compare o começo da R com o de D1' },
        { lead: 'III', text: 'Q de necrose ou delta negativa? Lembre do PR' },
        { lead: 'V1', text: 'QRS positivo ou negativo? Ajuda a localizar a via' },
        { lead: 'V2', text: 'Veja o pé da R: há empastamento?' },
      ],
      st: [
        ...B_ST_SEC,
        { lead: 'III', text: 'QRS negativo aqui: para onde vai o ST?' },
      ],
      t: [{ lead: 'I', text: 'A T aponta para o lado oposto ao QRS?' }, { lead: 'AVL', text: 'E aqui?' }, { lead: 'III', text: 'QRS negativo: para onde vai a T?' }, { lead: 'V5', text: 'T positiva, achatada ou negativa?' }],
    },
    medidas: { fc: 77, pr: 102, qrs: 132, qtc: 430, eixo: -30 },
    laudo: 'Ritmo sinusal, FC ≈ 77 bpm. PR curto (102 ms). QRS alargado (132 ms) com onda delta, mais evidente em D1, aVL e V2–V4, e delta negativa em D3; QRS negativo em V1, com R dominante a partir de V2. Alteração de repolarização secundária. QTc ≈ 430 ms.',
    conclusao: 'Pré-excitação ventricular (padrão de Wolff-Parkinson-White), com padrão que sugere via acessória posterosseptal (a localização exata depende do estudo eletrofisiológico).',
  },
  {
    n: 6, arquivo: 'caso-06', ptbxl: 12941, paciente: 'Homem, 61 anos', titulo: 'Infarto inferior antigo (área inativa)',
    gabarito: { tecnica: [TEC_OK], ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: ['Onda Q patológica'], st: [ST_N], t: [T_INV], qtc: [N] },
    porque: {
      qrs: 'Q larga em D3 e aVF: área inativa na parede inferior. Repare também na R já dominante em V2 com T positiva, que sugere extensão à parede posterior.',
      st: 'Sem supra nem infra: o infarto inferior é antigo, não agudo.',
      t: 'T negativa em D2, D3 e aVF, três derivações contíguas, na mesma parede das ondas Q.',
      eixo: 'D1 positivo e aVF quase isoelétrico: eixo ≈ 0°, normal.',
    },
    baloes: {
      qrs: B_QRS_INF,
      t: B_T_INF,
    },
    medidas: { fc: 53, pr: 178, qrs: 92, qtc: 432, eixo: 0 },
    laudo: 'Ritmo sinusal, FC ≈ 53 bpm. Eixo ≈ 0°. PR 178 ms. QRS 92 ms, com ondas Q em D3 e aVF. Onda T negativa em D2, D3 e aVF, sem supradesnivelamento de ST. QTc ≈ 432 ms.',
    conclusao: 'Área inativa inferior (infarto inferior antigo), com alteração de repolarização na mesma parede.',
  },
  {
    n: 7, arquivo: 'caso-07', ptbxl: 449, paciente: 'Mulher, 63 anos', titulo: 'Flutter atrial com condução 2:1',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: ['Flutter atrial'], fc: ['100 bpm ou mais'], eixo: [EIXO_N], p: [P_AUS], pr: [SEM_P], qrs: [N, SVE], st: [ST_N], t: ['Encoberta pelas ondas F', N], qtc: [N, 'Curto'] },
    porque: {
      ritmo: 'Ondas F em serrilhado em D2, D3 e aVF, sem linha de base entre elas, e RR regular.',
      fc: '≈ 175 bpm, regular: com QRS estreito nessa faixa, procure uma onda F escondida no QRS ou na T (condução 2:1).',
      qtc: 'Na taquicardia com ondas F, o QT é difícil de medir; não é o foco deste caso.',
      t: 'As ondas F se somam à T e impedem avaliá-la com segurança. Reavalie depois da reversão.',
      qrs: 'QRS estreito (72 ms), sem bloqueio. A voltagem preenche critério de sobrecarga de VE (Cornell ≈ 28 mm, acima de 20 na mulher); por isso ela também é aceita, mas o foco aqui é o ritmo. Confirme após a reversão.',
    },
    medidas: { fc: 175, qrs: 72, qtc: 339, eixo: -15 },
    laudo: 'Flutter atrial com condução AV 2:1, FC ventricular ≈ 175 bpm, regular. Ondas F em serrilhado nas derivações inferiores. Eixo ≈ −15°. QRS estreito (72 ms), com critério de voltagem para sobrecarga de VE.',
    conclusao: 'Flutter atrial com condução 2:1. Avaliar estabilidade, controle de frequência e anticoagulação.',
  },
  {
    n: 8, arquivo: 'caso-08', ptbxl: 350, paciente: 'Mulher, 80 anos', titulo: 'Bloqueio divisional anterossuperior esquerdo',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: [S], fc: [FC_N], eixo: [EIXO_E], p: [N], pr: [PR_N], qrs: ['Bloqueio divisional anterossuperior'], st: [ST_N], t: [N], qtc: [N] },
    porque: {
      eixo: 'D1 positivo, aVF negativo e D2 também negativo: eixo além de −30° (≈ −53°).',
      qrs: 'R em D1 e aVL (com q mínima) e rS em D2, D3 e aVF, com QRS estreito (90 ms) e eixo além de −45°.',
    },
    medidas: { fc: 71, pr: 164, qrs: 90, qtc: 416, eixo: -53 },
    laudo: 'Ritmo sinusal, FC ≈ 71 bpm. Eixo desviado para a esquerda (≈ −53°). PR 164 ms. QRS 90 ms, com R dominante em D1 e aVL e rS em D2, D3 e aVF. ST e T sem alterações. QTc ≈ 416 ms.',
    conclusao: 'Bloqueio divisional anterossuperior esquerdo.',
  },
  {
    n: 9, arquivo: 'caso-09', ptbxl: 611, paciente: 'Homem, 63 anos', titulo: 'Bradicardia sinusal',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: [S], fc: ['Menor que 50 bpm'], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N, SVE], st: [ST_N], t: [N], qtc: [N] },
    porque: {
      fc: 'Cerca de 7 quadrados grandes entre dois R: 300 ÷ 7 ≈ 41 bpm.',
      qrs: 'QRS de 102 ms, sem bloqueio nem Q patológica. O Sokolow-Lyon fica bem no limite (S de V1 ≈ 11 mm + R de V5 ≈ 24 mm = 35 mm); por isso sobrecarga de VE também é aceita.',
    },
    medidas: { fc: 41, pr: 182, qrs: 102, qtc: 384, eixo: 23 },
    laudo: 'Ritmo sinusal, FC ≈ 41 bpm. Eixo ≈ +23°. Onda P normal, PR 182 ms. QRS 102 ms, com voltagem no limite do Sokolow-Lyon. ST e T sem alterações. QTc ≈ 384 ms.',
    conclusao: 'Bradicardia sinusal. Voltagem no limite superior; restante do traçado normal.',
  },
  {
    n: 10, arquivo: 'caso-10', ptbxl: 279, paciente: 'Homem, mais de 89 anos', titulo: 'Bloqueio de ramo esquerdo com taquicardia de provável origem atrial ectópica',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: ['Ritmo atrial ectópico', S], fc: ['100 bpm ou mais'], eixo: [EIXO_E], p: [P_ECT, N], pr: [PR_N], qrs: ['Bloqueio de ramo esquerdo'], st: [ST_SEC], t: [T_SEC], qtc: [N, 'Longo'] },
    porque: {
      eixo: 'D1 positivo, aVF e D2 negativos: ≈ −39°.',
      qrs: 'QRS de 160 ms, R larga e entalhada em D1, aVL e V6, sem q septal, e rS ou QS profundo em V1–V3.',
      st: 'ST oposto ao QRS: elevado em V1–V3, onde o QRS é negativo, e deprimido em D1, aVL e V6, onde é positivo. É o esperado no BRE.',
      qtc: 'Com QRS largo, o QTc superestima a repolarização; não é o achado principal.',
      t: 'T também oposta ao QRS: positiva em V1–V3 e negativa em D1, aVL e V6.',
      ritmo: 'Há uma P antes de cada QRS, mas ela é negativa em D2, D3 e aVF e positiva em aVR: o estímulo não parece nascer no nó sinusal. Como a P é pequena e se mistura ao fim da T, sinusal também é aceito. Flutter com condução 2:1 entra no diferencial.',
      p: 'Pequena deflexão negativa (≈ 1 mm) em D2, D3 e aVF, logo antes do QRS, com P positiva em aVR.',
    },
    baloes: {
      p: [{ lead: 'II', text: 'P positiva ou negativa antes do QRS?' }, { lead: 'AVF', text: 'E aqui, para onde aponta a P?' }, { lead: 'AVR', text: 'A P sinusal é negativa aqui' }, { lead: 'V1', text: 'Componente negativo final largo = átrio esquerdo' }],
      st: B_ST_SEC,
      t: B_T_SEC,
    },
    medidas: { fc: 115, pr: 168, qrs: 160, qtc: 461, eixo: -39 },
    laudo: 'Taquicardia regular, FC ≈ 115 bpm, com P negativa em D2, D3 e aVF e positiva em aVR antes de cada QRS (provável ritmo atrial ectópico). Eixo desviado para a esquerda (≈ −39°). PR 168 ms. QRS 160 ms com morfologia de bloqueio de ramo esquerdo. Alteração de repolarização secundária.',
    conclusao: 'Bloqueio completo de ramo esquerdo, com taquicardia de provável origem atrial ectópica (diferencial: taquicardia sinusal com P de baixa voltagem e flutter 2:1). BRE novo, com dor torácica, pede critérios de Sgarbossa modificados e contexto clínico.',
  },
  {
    n: 11, arquivo: 'caso-11', ptbxl: 10505, paciente: 'Mulher, 25 anos', titulo: 'BAV de 2º grau Mobitz I (Wenckebach 3:2)',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: [S], fc: [FC_N, 'Menor que 50 bpm'], eixo: [EIXO_N], p: [P_SAD, N], pr: ['Algumas P não conduzem (BAV 2º grau)'], qrs: [N], st: [ST_N], t: [N], qtc: [N, 'Longo'] },
    porque: {
      ritmo: 'As P são sinusais e regulares (uma a cada ≈ 0,8 s, ≈ 76 bpm): o problema é a condução, não a origem.',
      fc: 'Os QRS vêm em pares (RR de 0,92 s e 1,48 s, alternando): FC ventricular média ≈ 52 bpm.',
      pr: 'Em cada grupo, o 1º PR mede ≈ 160 ms, o 2º ≈ 320 ms e a 3ª P fica sem QRS; depois o ciclo recomeça. PR que aumenta até uma P bloquear = Wenckebach. O banco de origem rotulou este ECG como BAV total, mas medindo P a P vê-se que o PR tem relação fixa com o ciclo: não é dissociação.',
      qrs: 'QRS estreito (82 ms), como é típico no Mobitz I (bloqueio no nó AV).',
      qtc: 'Com RR alternando, o QTc automático (≈ 537 ms) é pouco confiável; não é o foco deste caso.',
      t: 'T positiva em D2 e nas laterais. A T negativa isolada em V1 é normal.',
      p: 'A P de D2 chega a ≈ 3 mm, acima do limite de 2,5 mm, e é pontiaguda: critério de sobrecarga atrial direita. O valor é limítrofe, então normal também é aceito.',
    },
    medidas: { fc: 52, fa: 76, qrs: 82, qtc: 537, eixo: 59 },
    laudo: 'Ritmo sinusal, FC atrial ≈ 76 bpm. P de ≈ 3 mm em D2 (limítrofe para sobrecarga atrial direita). Condução AV 3:2 com prolongamento progressivo do PR (≈ 160 → 320 ms) até uma onda P bloqueada, gerando batimentos agrupados em pares; FC ventricular média ≈ 52 bpm. Eixo ≈ +59°. QRS estreito (82 ms). ST e T sem alterações.',
    conclusao: 'Bloqueio atrioventricular de 2º grau Mobitz I (Wenckebach), condução 3:2. Batimentos agrupados em pares são uma pista clássica de Wenckebach.',
  },
  {
    n: 12, arquivo: 'caso-12', ptbxl: 4199, paciente: 'Homem, 85 anos', titulo: 'Sobrecarga ventricular esquerda',
    gabarito: { tecnica: [TEC_ART], ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [P_SAE, N], pr: [PR_N], qrs: ['Sobrecarga de VE'], st: [ST_N, ST_SEC, 'Infradesnivelamento de ST'], t: [T_SEC, T_INV], qtc: [N] },
    porque: {
      tecnica: 'Há tremor fino na linha de base das derivações dos membros, sem impedir a análise.',
      qrs: 'Voltagem muito aumentada no meio do precórdio: R de ≈ 35 mm em V3 e ≈ 26 mm em V4, S de ≈ 22 mm em V2 e V3. A S mais funda + S de V4 soma ≈ 34 mm (Peguero-Lo Presti, positivo a partir de 28 mm no homem). O Sokolow-Lyon com a S de V1 não fecha (≈ 24 mm): um critério negativo não exclui sobrecarga.',
      st: 'Só infra discreto (≈ 0,5 mm) em V5 e V6.',
      t: 'T negativa em aVL e, menos, em D1, derivações de QRS positivo: na sobrecarga de VE, é mais provável ser secundária (strain). Compare com ECG anterior.',
      p: 'Em D2 a P é normal (≈ 2,2 mm), mas em V1 o componente final é negativo, ≈ 1 mm × 70 ms ou mais: índice de Morris positivo. Combina com a sobrecarga de VE.',
    },
    baloes: {
      qrs: [
        B_V1, B_III,
        { lead: 'V2', text: 'Quantos mm têm a R e a S?' },
        { lead: 'V4', text: 'Peguero: S mais funda + S de V4 ≥ 28 mm (homem) ou ≥ 23 mm (mulher)' },
        { lead: 'V5', text: 'Sokolow: S de V1 + R de V5 ou V6 ≥ 35 mm' },
      ],
      st: [B_ST_V2, B_ST_AVF, { lead: 'AVL', text: 'ST na linha de base ou abaixo?' }, { lead: 'V6', text: 'ST na linha de base ou abaixo?' }],
      t: [{ lead: 'I', text: 'T positiva ou negativa?' }, { lead: 'AVL', text: 'T na direção do QRS ou oposta?' }, { lead: 'V3', text: 'Altura, largura e simetria' }, { lead: 'V5', text: 'Acompanha o QRS ou aponta para o lado oposto?' }],
    },
    medidas: { fc: 77, pr: 148, qrs: 94, qtc: 439, eixo: 32 },
    laudo: 'Ritmo sinusal, FC ≈ 77 bpm. Eixo ≈ +32°. P com índice de Morris positivo em V1. PR 148 ms. QRS 94 ms, com aumento importante de voltagem nas precordiais (S profunda em V2–V3, R alta em V3–V4). T negativa em aVL e, menos, em D1. QTc ≈ 439 ms.',
    conclusao: 'Sobrecarga ventricular esquerda (critério de voltagem) e sinal de sobrecarga atrial esquerda.',
  },
  {
    n: 13, arquivo: 'caso-13', ptbxl: 7889, paciente: 'Mulher, 74 anos', titulo: 'Taquicardia supraventricular',
    gabarito: { tecnica: [TEC_ART], ritmo: ['Taquicardia supraventricular'], fc: ['100 bpm ou mais'], eixo: [EIXO_N], p: [P_AUS], pr: [SEM_P], qrs: [N, SVE], st: ['Infradesnivelamento de ST', ST_N], t: [N, 'Achatada'], qtc: [N] },
    porque: {
      tecnica: 'A linha de base dá um salto no começo de D2, D3 e D2 longo. O resto do traçado é legível.',
      ritmo: 'Taquicardia regular de QRS estreito a ≈ 160 bpm, sem P sinusal antes do QRS e sem serrilhado.',
      st: 'Infra de ST de ≈ 1 mm em D1, aVL, V5 e V6, comum durante a taquicardia; reavalie após a reversão.',
      t: 'T positiva e bem visível nas precordiais; nos membros ela é baixa, e a frequência alta dificulta a leitura.',
      qrs: 'QRS estreito (82 ms), sem bloqueio. A voltagem passa de leve os critérios para mulher (Cornell ≈ 21 mm, Peguero ≈ 25 mm); por isso sobrecarga de VE também é aceita.',
    },
    baloes: {
      st: [B_ST_V2, B_ST_AVF, { lead: 'I', text: 'ST na linha de base ou abaixo?' }, { lead: 'V6', text: 'ST na linha de base ou abaixo?' }],
      tecnica: [{ lead: 'RITMO', text: 'A linha de base é estável? Há tremor, salto ou oscilação?' }, { lead: 'I', text: 'P e QRS positivos? Há tremor na linha de base?' }, { lead: 'AVR', text: 'P e QRS deveriam ser negativos aqui' }, { lead: 'III', text: 'A linha de base fica no mesmo nível, sem tremor?' }],
    },
    medidas: { fc: 160, qrs: 82, qtc: 393, eixo: -12 },
    laudo: 'Taquicardia regular de QRS estreito (82 ms), FC ≈ 160 bpm, sem onda P sinusal visível. Eixo ≈ −12°. Infradesnivelamento de ST de ≈ 1 mm em D1, aVL, V5 e V6.',
    conclusao: 'Taquicardia supraventricular (provável reentrada AV). Se estável, manobra vagal e adenosina; se instável, cardioversão.',
  },
  {
    n: 14, arquivo: 'caso-14', ptbxl: 8032, paciente: 'Homem, 59 anos', titulo: 'QT longo',
    gabarito: { tecnica: [TEC_ART], ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [P_SAE, N], pr: [PR_N], qrs: [N, 'Onda Q patológica'], st: [ST_N], t: [N, 'Achatada'], qtc: ['Longo'] },
    porque: {
      tecnica: 'Tremor muscular em D1, D3 e aVL. Use D2 e as precordiais para medir o QT.',
      qtc: 'QT de ≈ 500 ms com FC de 79 bpm: QTc ≈ 548 ms (Fridericia), bem acima de 500.',
      t: 'T positiva, baixa e de base muito larga. O que chama atenção é onde ela termina: veja o QTc.',
      p: 'Em D2 a P é normal, mas em V1 o componente final é negativo, ≈ 1 mm × 60 ms: índice de Morris positivo, discreto. Normal também é aceito.',
      qrs: 'QRS de 98 ms, sem bloqueio. A Q/QS isolada em D3 pode ser normal.',
    },
    baloes: {
      tecnica: [{ lead: 'RITMO', text: 'A linha de base é estável? Há tremor, salto ou oscilação?' }, { lead: 'I', text: 'P e QRS positivos? Há tremor na linha de base?' }, { lead: 'AVR', text: 'P e QRS deveriam ser negativos aqui' }, { lead: 'AVL', text: 'A linha de base fica no mesmo nível, sem tremor?' }],
    },
    medidas: { fc: 79, pr: 154, qrs: 98, qtc: 548, eixo: -9 },
    laudo: 'Ritmo sinusal, FC ≈ 79 bpm. Eixo ≈ −9°. P com índice de Morris discretamente positivo em V1. PR 154 ms. QRS 98 ms. Onda T alargada e QT prolongado (QT ≈ 500 ms; QTc ≈ 548 ms).',
    conclusao: 'Intervalo QT prolongado (QTc acima de 500 ms). Revisar medicações e eletrólitos (potássio, magnésio, cálcio).',
  },
  {
    n: 15, arquivo: 'caso-15', ptbxl: 6785, paciente: 'Homem, 51 anos', titulo: 'Isquemia anterior em evolução e infarto inferior antigo',
    gabarito: { tecnica: [TEC_OK], ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [Q_PAT, SVE], st: [SUPRA, ST_N], t: [T_INV], parede: [ANT], qtc: [N, 'Longo'] },
    porque: {
      qrs: 'Q em D3 e aVF: área inativa inferior. A voltagem fica no limite de sobrecarga de VE (Cornell ≈ 28 mm, Peguero ≈ 29 mm); marcar também é aceito.',
      st: 'Supra discreto em V1–V3 (≈ 1 a 1,5 mm), abaixo do corte de 2 mm em V2–V3 para homens a partir de 40 anos. Por isso "sem desnivelamento significativo" também é aceito.',
      t: 'T negativa e simétrica em V2–V4, com final profundo depois de um ST levemente elevado: isquemia anterior em evolução (lembra o padrão de Wellens).',
      parede: 'A T negativa e o supra discreto estão em V2–V4: parede anterior (descendente anterior). Na inferior há Q antiga, sem alteração aguda.',
      qtc: 'QTc ≈ 454 ms, no limite para homem (450 ms): as duas respostas são aceitas.',
    },
    baloes: {
      qrs: B_QRS_INF,
      st: [B_ST_V2, B_ST_V3, B_ST_V4, B_ST_AVF],
      t: B_T_ANT,
    },
    medidas: { fc: 67, pr: 166, qrs: 110, qtc: 454, eixo: -16 },
    laudo: 'Ritmo sinusal, FC ≈ 67 bpm. Eixo ≈ −16°. PR 166 ms. QRS 110 ms, com ondas Q em D3 e aVF. Supradesnivelamento discreto de ST com ondas T negativas e simétricas em V2–V4. QTc ≈ 454 ms.',
    conclusao: 'Alteração isquêmica anterosseptal em evolução e área inativa inferior. Correlacionar com clínica e troponina; T profunda em V2–V3 pode indicar lesão crítica da DA.',
  },
  {
    n: 16, arquivo: 'caso-16', ptbxl: 532, paciente: 'Mulher, 73 anos', titulo: 'IAM com supra de ST de parede inferior',
    gabarito: { tecnica: [TEC_OK], ritmo: [S], fc: [FC_N], eixo: [EIXO_E], p: [N], pr: [PR_N], qrs: [Q_PAT, 'Bloqueio divisional anterossuperior'], st: [SUPRA], t: [T_FUS, T_INV], parede: [INF], qtc: [N] },
    porque: {
      eixo: 'Eixo ≈ −66°: D1 positivo, D2 e aVF negativos. Aqui o desvio vem das ondas Q/QS da área inferior, não necessariamente de BDAS.',
      qrs: 'QS em D3 e aVF e Q em D2: necrose inferior já estabelecida.',
      st: 'ST elevado e convexo em D2, D3 e aVF (≈ 2 a 2,5 mm), com infra em aVL e discreto infra de V2 a V6.',
      parede: 'Supra em D2, D3 e aVF = parede inferior. O infra em aVL é a imagem em espelho, que reforça que o supra é isquêmico. D3 maior que D2 aponta para a coronária direita.',
      t: 'Em D2, D3 e aVF, ST e T formam uma só onda convexa, com o final da T já levemente negativo: sinal de evolução do infarto.',
    },
    baloes: {
      qrs: B_QRS_INF,
      st: [B_ST_V2, B_ST_AVF, B_ST_AVL, { lead: 'III', text: 'ST elevado? Compare a altura com a de D2' }],
      t: B_T_INF,
    },
    medidas: { fc: 78, pr: 152, qrs: 98, qtc: 384, eixo: -66 },
    laudo: 'Ritmo sinusal, FC ≈ 78 bpm. Eixo ≈ −66°. PR 152 ms. QRS 98 ms com ondas Q/QS em D2, D3 e aVF. Supradesnivelamento de ST em D2, D3 e aVF (maior em D3), com infradesnivelamento recíproco em aVL e discreto infra de V2 a V6. QTc ≈ 384 ms.',
    conclusao: 'Infarto de parede inferior com supra de ST e ondas Q (provavelmente recente). Em paciente com dor, é IAM com supra até prova em contrário: reperfusão imediata. Fazer V3R e V4R para ver o ventrículo direito.',
  },
  {
    n: 17, arquivo: 'caso-17', ptbxl: 1063, paciente: 'Homem, 69 anos', titulo: 'IAM com supra de ST anterior extenso e inferior',
    gabarito: { tecnica: [TEC_ART], ritmo: [S], fc: [FC_N], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N, Q_PAT], st: [SUPRA], t: [T_FUS, 'Alta'], parede: [ANT, INF], qtc: [N] },
    porque: {
      tecnica: 'Tremor em D1 e aVL e oscilação da linha de base em V4, sem esconder o supra.',
      qrs: 'QRS de 112 ms, ainda sem Q bem formada: o supra domina o traçado (fase hiperaguda).',
      st: 'Supra enorme e convexo de V1 a V4 (chega a ≈ 22 mm em V3, em "lápide"), e supra de ≈ 4 mm em D2, D3 e aVF. Em V5 ainda há ≈ 2 mm. Infra em aVR e aVL.',
      parede: 'Supra de V1 a V4 = parede anterior; supra também em D2, D3 e aVF = inferior. As duas juntas costumam ser uma descendente anterior longa, que dá a volta na ponta do coração.',
      t: 'De V1 a V4, QRS, ST e T se fundem em uma onda única e enorme (T hiperaguda dentro do supra).',
    },
    baloes: {
      qrs: [B_V1, B_V6, B_AVL, B_III, { lead: 'V3', text: 'Onde termina o QRS e começa o ST?' }],
      st: [B_ST_V3, B_ST_V4, B_ST_AVF, B_ST_AVL],
      t: [...B_T_ANT, { lead: 'II', text: 'Consegue separar o ST da T?' }],
    },
    medidas: { fc: 88, pr: 136, qrs: 112, qtc: 425, eixo: 68 },
    laudo: 'Ritmo sinusal, FC ≈ 88 bpm. Eixo ≈ +68°. PR 136 ms. QRS 112 ms. Supradesnivelamento de ST acentuado e convexo de V1 a V4 (máximo em V3) e em D2, D3 e aVF, com infradesnivelamento em aVR e aVL. QTc ≈ 425 ms.',
    conclusao: 'IAM com supra de ST anterior extenso e inferior, em fase aguda (provável oclusão de descendente anterior longa). Emergência: reperfusão imediata, de preferência angioplastia primária.',
  },
  {
    n: 18, arquivo: 'caso-18', ptbxl: 19067, paciente: 'Homem, 59 anos', titulo: 'Infarto anterior com supra de ST e ondas QS',
    gabarito: { tecnica: [TEC_OK, TEC_ART], ritmo: [S], fc: [FC_N], eixo: [EIXO_E, EIXO_N], p: [N], pr: [PR_N], qrs: [Q_PAT], st: [SUPRA], t: [T_INV, T_FUS], parede: [ANT], qtc: [N] },
    porque: {
      eixo: 'Baixa voltagem nos membros deixa o eixo difícil de medir (≈ −40° pelo algoritmo).',
      qrs: 'QS profundo de V1 a V4: não há R, a parede anterior já perdeu músculo.',
      st: 'ST elevado e convexo de V2 a V4 (≈ 4 a 6,5 mm), em cima do QS, com extensão menor a V5 (≈ 2,5 mm).',
      parede: 'Supra e QS de V1 a V4 = parede anterior (descendente anterior). Nas inferiores o supra é só discreto (≈ 1 mm), bem menor que o anterior.',
      t: 'Depois do ST elevado, a T termina negativa de V2 a V5: fase de evolução do infarto anterior.',
    },
    baloes: {
      qrs: [
        B_V6, B_III,
        { lead: 'V2', text: 'Existe R antes da onda negativa?' },
        { lead: 'V3', text: 'A R cresce de V1 a V4, como deveria?' },
        { lead: 'V4', text: 'Sem R até aqui = QS (necrose anterior)' },
      ],
      st: [B_ST_V2, B_ST_V3, B_ST_V4, B_ST_AVF],
      t: [...B_T_ANT, { lead: 'V5', text: 'E aqui, como a T termina?' }],
    },
    medidas: { fc: 65, pr: 160, qrs: 102, qtc: 427, eixo: -40 },
    laudo: 'Ritmo sinusal, FC ≈ 65 bpm. Baixa voltagem no plano frontal; eixo ≈ −40°. PR 160 ms. QRS 102 ms com complexos QS de V1 a V4. Supradesnivelamento de ST convexo de V2 a V4, menor em V5 e discreto nas inferiores. QTc ≈ 427 ms.',
    conclusao: 'Infarto anterior (anterosseptal) com supra de ST e ondas QS. Se há dor recente, tratar como IAM com supra; supra que persiste semanas depois com QS sugere aneurisma de ventrículo esquerdo — comparar com ECG anterior.',
  },
  {
    n: 19, arquivo: 'caso-19', ptbxl: 2993, paciente: 'Mulher, 85 anos', titulo: 'IAM inferolateral com extensão posterior',
    gabarito: { tecnica: [TEC_ART, TEC_OK], ritmo: [S], fc: [FC_N, 'Menor que 50 bpm'], eixo: [EIXO_N], p: [N], pr: [PR_N], qrs: [N], st: [SUPRA, 'Infradesnivelamento de ST'], t: [T_FUS, N], parede: [INF, LAT, POST], qtc: ['Longo'] },
    porque: {
      fc: 'FC ≈ 51 bpm, no limite da bradicardia (comum no IAM inferior, por reflexo vagal).',
      st: 'Há os dois: supra em D2, D3, aVF, V5 e V6 e infra de V1 a V3 (≈ 1,5 a 4 mm). D1 e aVL também têm infra: é o espelho da parede inferior.',
      parede: 'Supra em D2, D3 e aVF = inferior; em V5 e V6 = lateral baixa. O infra de V1 a V3 é o supra da parede posterior visto de frente (espelho). Juntas, costumam ser uma coronária direita dominante ou a circunflexa.',
      qtc: 'QTc ≈ 544 ms: longo.',
      t: 'Nas derivações com supra (D2, D3, aVF, V5 e V6), a T sai direto do ST elevado, sem separação nítida.',
    },
    baloes: {
      st: [B_ST_V2, B_ST_AVF, B_ST_AVL, { lead: 'V6', text: 'E na lateral baixa (V5 e V6)?' }],
      t: [{ lead: 'II', text: 'Consegue separar o ST da T?' }, { lead: 'AVF', text: 'E aqui?' }, { lead: 'V2', text: 'A T acompanha o infra de ST?' }, { lead: 'V6', text: 'Onde termina o ST e começa a T?' }],
    },
    medidas: { fc: 51, pr: 160, qrs: 90, qtc: 544, eixo: 0 },
    laudo: 'Ritmo sinusal, FC ≈ 51 bpm. Eixo ≈ 0°. PR 160 ms. QRS 90 ms. Supradesnivelamento de ST em D2, D3, aVF, V5 e V6. Infradesnivelamento de ST de V1 a V3 e, recíproco, em D1 e aVL. QTc ≈ 544 ms.',
    conclusao: 'IAM com supra de ST inferolateral com extensão posterior (infra de V1 a V3 = espelho). Reperfusão imediata; derivações V7–V9 confirmam a parede posterior. QT longo.',
  },
];

export const CASOS_CREDITO = 'Traçados reais do banco PTB-XL (Wagner et al., Scientific Data 2020; PhysioNet), licença CC BY 4.0. Medidas do PTB-XL+ (12SL).';
