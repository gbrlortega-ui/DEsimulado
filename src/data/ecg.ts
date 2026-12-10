/**
 * Guia de ECG (aba "ECG"): um ECG normal analisado em 10 etapas + laudo (11).
 * Traçados gerados por código (não são exames reais). Fica fora do banco de questões.
 */

export type Wave = 'p' | 'qrs' | 'st' | 't';
export type Waves = Partial<Record<Wave, 1 | 0>>;
export type Lead = 'D1' | 'D2' | 'D3' | 'aVR' | 'aVL' | 'aVF' | 'V1' | 'V2' | 'V3' | 'V4' | 'V5' | 'V6';
/** Derivação no traçado ou o D2 longo (faixa de ritmo). */
export type Spot = Lead | 'strip';

export interface Criterion {
  where: string;
  text: string;
  leads: Spot[];
  waves: Waves;
  exp: 'Sim' | 'Não';
  why: string;
}

/** Parâmetros do traçado de exemplo de uma alteração (ver `synth`). */
export interface SynthOpts {
  P?: number[]; Q?: number[]; pr?: number; pa?: number; pw?: number; r?: number; s?: number; q?: number;
  ta?: number; tw?: number; qw?: number; qt?: number; st?: number; u?: number;
  bifid?: 1; rbbb?: 1; lbbb?: 1; delta?: 1; wellens?: 1; fib?: 1; flutter?: 1; noise?: 1; inv?: 1;
  trio?: [number, number, number?][];
  /** Nome das três derivações do `trio` (padrão: D1 · aVF · D2). */
  trioLabels?: string;
}

export interface Alteration {
  key: string;
  short: string;
  title: string;
  where: string;
  look: string;
  means: string;
  o: SynthOpts;
}

export interface EcgStep {
  n: number;
  short: string;
  upper: string;
  label: string;
  q: string;
  intro: string;
  leads: Spot[];
  waves: Waves;
  tags: Partial<Record<Spot, string>>;
  crit: Criterion[];
  note: string;
  conclusion: string;
  alts: Alteration[];
}

const ALL: Lead[] = ['D1', 'D2', 'D3', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6'];

export const ECG_STEPS: EcgStep[] = [
      { n: 1, short: 'Técnica', upper: 'QUALIDADE TÉCNICA', label: 'Técnica', q: 'O traçado é confiável para interpretar?', intro: 'Antes de qualquer diagnóstico, confira se o ECG foi bem registrado. Um eletrodo trocado ou um artefato imitam doença.', leads: ['D1', 'aVR', 'strip'], waves: { p: 1, qrs: 1 }, tags: { D1: 'tudo +', aVR: 'tudo −' },
        crit: [
          { where: 'Papel', text: 'Velocidade de 25 mm/s (quadrado grande = 200 ms) e 10 mm/mV', leads: ['strip'], waves: {}, exp: 'Sim', why: 'Calibração padrão: 1 mV ocupa 10 mm e cada quadrado grande vale 200 ms.' },
          { where: 'Todas', text: 'Linha de base estável, sem artefato ou tremor', leads: ALL, waves: {}, exp: 'Sim', why: 'Nenhuma derivação tem oscilação fina ou linha de base ondulando.' },
          { where: 'D1 · aVR', text: 'P, QRS e T positivos em D1 e negativos em aVR', leads: ['D1', 'aVR'], waves: { p: 1, qrs: 1, t: 1 }, exp: 'Sim', why: 'É o esperado com os eletrodos dos braços no lugar certo.' }
        ],
        note: 'Traçado bem registrado: é a base para todas as outras etapas.',
        conclusion: 'Traçado tecnicamente adequado: calibração padrão, sem artefatos, eletrodos bem posicionados.',
        alts: [
          { key: 'noise', short: 'Artefato', title: 'Artefato ou tremor', where: 'qualquer derivação', look: 'linha de base com oscilações finas e irregulares.', means: 'interferência elétrica, tremor ou paciente se mexendo. Não interprete ST nesse trecho; repita o exame.', o: { noise: 1 } },
          { key: 'inv', short: 'Braços trocados', title: 'Troca dos eletrodos dos braços', where: 'D1 e aVR, e a progressão de R nas precordiais', look: 'P, QRS e T negativos em D1, com aVR positiva.', means: 'erro de posicionamento que imita dextrocardia. O que diferencia as duas é a progressão da onda R nas precordiais: na troca de eletrodos ela é normal; na dextrocardia verdadeira não há progressão de R. Refaça antes de laudar.', o: { inv: 1 } }
        ] },
      { n: 2, short: 'Ritmo', upper: 'RITMO E REGULARIDADE', label: 'Ritmo', q: 'O estímulo nasce no nó sinusal?', intro: 'No ritmo sinusal o estímulo desce do átrio direito alto para baixo e para a esquerda. Por isso a onda P é positiva em D1, D2 e aVF e negativa em aVR. Depois confira se cada P conduz um QRS: origem e condução são perguntas diferentes.', leads: ['D1', 'D2', 'aVF', 'aVR', 'strip'], waves: { p: 1 }, tags: { D1: 'P +', D2: 'P +', aVF: 'P +', aVR: 'P −', strip: 'PP e RR' },
        crit: [
          { where: 'D1', text: 'Onda P positiva em D1', leads: ['D1'], waves: { p: 1 }, exp: 'Sim', why: 'As P (em roxo) são positivas em D1: o vetor atrial aponta para a esquerda.' },
          { where: 'D2', text: 'Onda P positiva em D2', leads: ['D2'], waves: { p: 1 }, exp: 'Sim', why: 'D2 é a melhor derivação para ver a P sinusal: aqui ela é positiva e bem visível.' },
          { where: 'aVF', text: 'Onda P positiva em aVF', leads: ['aVF'], waves: { p: 1 }, exp: 'Sim', why: 'P positiva em aVF: o estímulo desce do átrio alto para baixo.' },
          { where: 'aVR', text: 'Onda P negativa em aVR', leads: ['aVR'], waves: { p: 1 }, exp: 'Sim', why: 'aVR “olha” o coração de cima e da direita, então a P sinusal se afasta dela.' },
          { where: 'D2 longo', text: 'PP e RR regulares', leads: ['strip'], waves: { p: 1, qrs: 1 }, exp: 'Sim', why: 'Tanto as P quanto os QRS aparecem a cada 800 ms. Confira com o compasso.' },
          { where: 'D2 longo', text: 'Toda P é seguida de um QRS, com PR constante (1:1)', leads: ['strip'], waves: { p: 1, qrs: 1 }, exp: 'Sim', why: 'Cada P conduz um QRS, sempre à mesma distância: a condução AV está normal.' }
        ],
        note: 'P positiva em D1, D2 e aVF, negativa em aVR, regular e conduzindo 1:1: ritmo sinusal.',
        conclusion: 'Ritmo sinusal regular, com condução atrioventricular 1:1.',
        alts: [
          { key: 'ectopic', short: 'P negativa', title: 'P negativa em D2, D3 e aVF', where: 'D2, D3 e aVF', look: 'onda P invertida nas derivações inferiores, com PR curto ou normal.', means: 'o estímulo nasce embaixo no átrio ou na junção e sobe: ritmo atrial ectópico baixo ou juncional.', o: { pa: -0.15, pr: 0.12 } },
          { key: 'af', short: 'Fibrilação atrial', title: 'Sem onda P e RR irregular', where: 'D2 longo e V1', look: 'linha de base tremida, sem P, e RR irregularmente irregular.', means: 'fibrilação atrial: os átrios não se contraem de forma organizada. Avalie anticoagulação.', o: { pa: 0, fib: 1, Q: [0.2, 0.78, 1.42, 1.85, 2.6] } },
          { key: 'flutter', short: 'Flutter', title: 'Ondas F em serrilhado', where: 'D2, D3, aVF e V1', look: 'ondas F negativas em serrilhado nas inferiores, a ≈ 300/min, sem linha de base entre elas; condução 2:1 (FC ≈ 150) ou, como aqui, 4:1 (FC ≈ 75).', means: 'flutter atrial: circuito de macrorreentrada no átrio direito.', o: { pa: 0, flutter: 1, Q: [0.35, 1.15, 1.95, 2.75] } },
          { key: 'bavt', short: 'Dissociação AV', title: 'P regulares sem relação com o QRS', where: 'D2 longo', look: 'PP regular e RR regular, cada um no seu ritmo, com PR diferente a cada batimento e P caindo também dentro ou depois do QRS.', means: 'aqui a frequência atrial é maior que a ventricular: o nó sinusal funciona, mas nenhum estímulo chega aos ventrículos (BAV total). Dissociação também ocorre sem bloqueio, quando um ritmo juncional ou ventricular fica mais rápido que o sinusal. Ritmo sinusal não exige condução 1:1.', o: { P: [0.05, 0.71, 1.37, 2.03, 2.69], Q: [0.35, 1.6, 2.85] } }
        ] },
      { n: 3, short: 'FC', upper: 'FREQUÊNCIA CARDÍACA', label: 'Frequência', q: 'Qual a frequência cardíaca?', intro: 'Regra dos 300: divida 300 pelo número de quadrados grandes entre dois QRS. Regra dos 1500: divida 1500 pelos quadradinhos. No ritmo irregular, conte os QRS em 10 s e multiplique por 6. Use o compasso no D2 longo: clique em dois QRS seguidos.', leads: ['strip'], waves: { qrs: 1 }, tags: { strip: 'meça o RR' },
        crit: [
          { where: 'D2 longo', text: 'RR de 4 quadrados grandes (800 ms)', leads: ['strip'], waves: { qrs: 1 }, exp: 'Sim', why: 'Do pico de uma R ao da próxima são 4 quadrados grandes = 20 quadradinhos = 800 ms.' },
          { where: 'Cálculo', text: 'Frequência ≈ 75 bpm', leads: ['strip'], waves: { qrs: 1 }, exp: 'Sim', why: '300 / 4 = 75 bpm, ou 1500 / 20 = 75 bpm.' },
          { where: 'D2 longo', text: 'Frequência atrial diferente da ventricular', leads: ['strip'], waves: { p: 1, qrs: 1 }, exp: 'Não', why: 'Uma P para cada QRS: átrios e ventrículos a 75 bpm.' }
        ],
        note: 'Frequência entre 50 e 99 bpm, igual em átrios e ventrículos.',
        conclusion: 'Frequência cardíaca de 75 bpm.',
        alts: [
          { key: 'brady', short: 'Bradicardia', title: 'Bradicardia sinusal (< 50 bpm)', where: 'D2 longo', look: 'P sinusal antes de cada QRS, com RR longo.', means: 'tônus vagal, atletas, betabloqueador, hipotireoidismo ou doença do nó sinusal.', o: { P: [0.15, 1.45, 2.75] } },
          { key: 'tachy', short: 'Taquicardia', title: 'Taquicardia sinusal (≥ 100 bpm)', where: 'D2 longo', look: 'P sinusal antes de cada QRS, com RR curto; a P pode encostar na T anterior.', means: 'resposta a dor, febre, hipovolemia, anemia ou TEP. Trate a causa.', o: { P: [0.1, 0.6, 1.1, 1.6, 2.1, 2.6], ta: 0.25, qt: 0.24 } },
          { key: 'tsv', short: 'Taquiarritmia', title: 'Taquiarritmia: FC ≥ 100 sem P sinusal', where: 'D2 longo e V1', look: 'QRS estreito e RR regular a ≈ 180 bpm, sem P visível antes do QRS.', means: 'taquicardia supraventricular (reentrada nodal ou por via acessória). RR irregular: pense em FA; 150 bpm regular: flutter 2:1; QRS largo: trate como TV até prova em contrário. Instável: cardioversão.', o: { pa: 0, Q: [0.15, 0.48, 0.81, 1.14, 1.47, 1.8, 2.13, 2.46, 2.79], qt: 0.19, ta: 0.25, tw: 0.04 } },
          { key: 'diss', short: 'FA ≠ FV', title: 'Frequência atrial (FA) diferente da ventricular (FV)', where: 'D2 longo', look: 'conte P e QRS separadamente: aqui há duas P para cada QRS (FA 100 bpm, FV 50 bpm).', means: 'mais P que QRS: bloqueio AV (2:1, avançado ou total). Mais QRS que P: dissociação por ritmo juncional ou ventricular acelerado, ou TV. Aqui FA e FV são frequências, não fibrilação atrial e ventricular.', o: { P: [0.1, 0.7, 1.3, 1.9, 2.5], Q: [0.28, 1.48, 2.68] } }
        ] },
      { n: 4, short: 'Eixo', upper: 'EIXO ELÉTRICO', label: 'Eixo', q: 'Para onde aponta o eixo do QRS?', intro: 'Olhe a polaridade predominante do QRS em D1 e aVF. Se D1 for positivo e aVF negativo, D2 decide: D2 positivo ainda é normal (0° a −30°); D2 negativo é desvio à esquerda. Normal no adulto: −30° a +90°.', leads: ['D1', 'aVF', 'D2'], waves: { qrs: 1 }, tags: { D1: 'QRS +', aVF: 'QRS +', D2: 'QRS +' },
        crit: [
          { where: 'D1', text: 'QRS predominantemente positivo em D1', leads: ['D1'], waves: { qrs: 1 }, exp: 'Sim', why: 'A onda R é maior que a S em D1.' },
          { where: 'aVF', text: 'QRS predominantemente positivo em aVF', leads: ['aVF'], waves: { qrs: 1 }, exp: 'Sim', why: 'R dominante em aVF: o vetor aponta para baixo.' },
          { where: 'D2', text: 'É preciso usar D2 para decidir', leads: ['D2'], waves: { qrs: 1 }, exp: 'Não', why: 'D2 só desempata quando aVF é negativo. Com D1 e aVF positivos, o eixo está entre 0° e +90°. Aqui ele fica perto de +60°, onde D2 é o QRS mais alto.' }
        ],
        note: 'D1 e aVF positivos, com o QRS mais alto em D2: eixo ≈ +60°.',
        conclusion: 'Eixo elétrico normal, em torno de +60°.',
        alts: [
          { key: 'axisL', short: 'Desvio à esquerda', title: 'D1 +, aVF −, D2 −', where: 'D1, aVF e D2', look: 'QRS negativo em aVF e também em D2.', means: 'eixo além de −30°. Se passar de −45°, com qR em D1/aVL e rS nas inferiores, pense em BDAS (veja a etapa QRS); outras causas: sobrecarga de VE, IAM inferior antigo, pré-excitação.', o: { trio: [[0.9, 0.1], [0.15, 0.8], [0.2, 0.7]] } },
          { key: 'axisN', short: '0° a −30°', title: 'D1 +, aVF −, D2 +', where: 'D1, aVF e D2', look: 'aVF negativo, mas D2 positivo.', means: 'eixo ainda normal. Por isso só D1 e aVF não bastam para chamar de desvio.', o: { trio: [[0.9, 0.1], [0.2, 0.6], [0.7, 0.2]] } },
          { key: 'axisR', short: 'Desvio à direita', title: 'D1 −, aVF +', where: 'D1 e aVF', look: 'QRS negativo em D1 e positivo em aVF.', means: 'eixo além de +90°: sobrecarga de VD, TEP, DPOC, IAM lateral, troca de eletrodos ou BDPI (este só depois de excluir as outras causas).', o: { trio: [[0.15, 0.8], [0.9, 0.1], [0.8, 0.15]] } },
          { key: 'axisX', short: 'Desvio extremo', title: 'D1 −, aVF −', where: 'D1 e aVF', look: 'QRS negativo em D1 e também em aVF.', means: 'eixo entre −90° e ±180°: pense em taquicardia ventricular (se o QRS for largo), hipercalemia, sobrecarga de VD acentuada ou troca de eletrodos.', o: { trio: [[0.15, 0.8], [0.15, 0.8], [0.15, 0.9]] } }
        ] },
      { n: 5, short: 'Onda P', upper: 'ONDA P', label: 'Onda P', q: 'A onda P tem duração, amplitude e forma normais?', intro: 'Em D2: duração até 110 ms (quase 3 quadradinhos) e amplitude até 2,5 mm. Em V1 a P pode ser bifásica, mas o componente negativo não deve ser largo e profundo.', leads: ['D2', 'V1'], waves: { p: 1 }, tags: { D2: '≤ 110 ms · ≤ 2,5 mm', V1: 'bifásica?' },
        crit: [
          { where: 'D2', text: 'Duração da P até 110 ms', leads: ['D2'], waves: { p: 1 }, exp: 'Sim', why: 'A P ocupa cerca de 2 quadradinhos (≈ 90 ms).' },
          { where: 'D2', text: 'Amplitude da P até 2,5 mm', leads: ['D2'], waves: { p: 1 }, exp: 'Sim', why: 'A P tem ≈ 1,5 mm de altura.' },
          { where: 'V1', text: 'Componente negativo da P em V1 largo e profundo', leads: ['V1'], waves: { p: 1 }, exp: 'Não', why: 'Sem índice de Morris: não há sinal de sobrecarga atrial esquerda.' }
        ],
        note: 'P pequena, arredondada e curta: átrios sem sobrecarga.',
        conclusion: 'Ondas P de morfologia, duração e amplitude normais.',
        alts: [
          { key: 'pm', short: 'Sobrecarga esquerda', title: 'P larga e bífida em D2', where: 'D2 e V1', look: 'P ≥ 120 ms com entalhe (dois picos) em D2 e, em V1, componente negativo final ≥ 1 mm × 40 ms (índice de Morris).', means: 'sobrecarga atrial esquerda: estenose mitral, hipertensão, insuficiência cardíaca.', o: { bifid: 1 } },
          { key: 'pp', short: 'Sobrecarga direita', title: 'P alta e apiculada em D2', where: 'D2, D3 e aVF', look: 'P > 2,5 mm, pontiaguda, em D2, D3 e aVF, com duração normal.', means: 'sobrecarga atrial direita: DPOC, hipertensão pulmonar, cardiopatias congênitas.', o: { pa: 0.32, pw: 0.03 } }
        ] },
      { n: 6, short: 'PR', upper: 'INTERVALO PR', label: 'PR', q: 'A condução dos átrios aos ventrículos está normal?', intro: 'Meça do início da P ao início do QRS. Normal: 120–200 ms (3 a 5 quadradinhos) e constante. Compare vários PR seguidos no D2 longo: o comportamento do PR define o tipo de bloqueio.', leads: ['strip', 'D2'], waves: { p: 1, qrs: 1 }, tags: { strip: 'compare os PR', D2: 'PR' },
        crit: [
          { where: 'D2', text: 'PR entre 120 e 200 ms', leads: ['D2', 'strip'], waves: { p: 1, qrs: 1 }, exp: 'Sim', why: 'O PR tem 4 quadradinhos = 160 ms.' },
          { where: 'D2 longo', text: 'PR igual em todos os batimentos', leads: ['strip'], waves: { p: 1, qrs: 1 }, exp: 'Sim', why: 'Todas as P estão à mesma distância do seu QRS.' },
          { where: 'D2 longo', text: 'Alguma P sem QRS depois dela', leads: ['strip'], waves: { p: 1, qrs: 1 }, exp: 'Não', why: 'Nenhuma P bloqueada.' }
        ],
        note: 'PR de 160 ms, fixo e sem P bloqueadas: condução AV normal.',
        conclusion: 'Intervalo PR normal (160 ms) e constante.',
        alts: [
          { key: 'bav1', short: 'BAV 1º grau', title: 'PR fixo maior que 200 ms', where: 'D2 longo', look: 'toda P conduz, mas com PR longo e constante.', means: 'atraso no nó AV, geralmente benigno.', o: { pr: 0.32 } },
          { key: 'wenck', short: 'Mobitz I', title: 'PR aumenta até uma P bloquear', where: 'D2 longo', look: 'PR cada vez mais longo (aqui 160 → 280 ms) até uma P sem QRS; depois o ciclo recomeça com PR curto. A pausa é menor que dois RR.', means: 'BAV de 2º grau Mobitz I (Wenckebach): bloqueio no nó AV, em geral benigno.', o: { P: [0.05, 0.8, 1.55, 2.3, 3.05], Q: [0.21, 1.08, 2.46] } },
          { key: 'mob2', short: 'Mobitz II', title: 'PR fixo com P bloqueada de repente', where: 'D2 longo', look: 'PR constante e, sem aviso, uma P sem QRS.', means: 'BAV de 2º grau Mobitz II: bloqueio abaixo do nó AV (QRS muitas vezes largo), com risco de evoluir para BAV total: indica marcapasso.', o: { P: [0.1, 0.8, 1.5, 2.2, 2.9], Q: [0.27, 0.97, 2.37, 3.07] } },
          { key: 'bavt', short: 'BAV total', title: 'P e QRS sem relação', where: 'D2 longo', look: 'PP e RR regulares, mas independentes. QRS estreito se o escape é juncional (40–60 bpm), largo se ventricular (20–40 bpm).', means: 'nenhum estímulo atrial chega aos ventrículos: geralmente indica marcapasso.', o: { P: [0.05, 0.71, 1.37, 2.03, 2.69], Q: [0.35, 1.6, 2.85] } },
          { key: 'wpw', short: 'Pré-excitação', title: 'PR curto com onda delta', where: 'todas', look: 'PR < 120 ms, empastamento inicial do QRS (onda delta), QRS alargado e alteração secundária de ST-T.', means: 'via acessória. Com taquicardia associada, é a síndrome de Wolff-Parkinson-White. Na FA pré-excitada, evite drogas que bloqueiam o nó AV.', o: { pr: 0.1, delta: 1, qw: 1.4 } }
        ] },
      { n: 7, short: 'QRS', upper: 'COMPLEXO QRS', label: 'QRS', q: 'O QRS tem duração, forma e voltagem normais?', intro: 'Até 110 ms é normal; 110–119 ms é atraso de condução; 120 ms ou mais é QRS largo. Depois veja a morfologia em V1 e V6, ondas Q, a progressão da R nas precordiais e a voltagem.', leads: ['V1', 'V6', 'D1'], waves: { qrs: 1 }, tags: { V1: 'rS', V6: 'qR', D1: '≈ 90 ms' },
        crit: [
          { where: 'D1 · D2', text: 'QRS com menos de 110 ms', leads: ['D1', 'D2'], waves: { qrs: 1 }, exp: 'Sim', why: 'QRS de ≈ 90 ms (pouco mais de 2 quadradinhos).' },
          { where: 'V1 · V6', text: 'Morfologia de bloqueio de ramo (rSR’ em V1 ou R entalhada em V6)', leads: ['V1', 'V6'], waves: { qrs: 1 }, exp: 'Não', why: 'V1 com rS e V6 com qR: morfologia normal.' },
          { where: 'V1 → V6', text: 'A onda R cresce de V1 a V5, com transição em V3–V4', leads: ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'], waves: { qrs: 1 }, exp: 'Sim', why: 'A R cresce e a S diminui ao longo das precordiais.' },
          { where: 'Todas', text: 'Ondas Q patológicas (≥ 40 ms ou ≥ 25% da R)', leads: ALL, waves: { qrs: 1 }, exp: 'Não', why: 'Só pequenas q septais em D1, aVL e V5–V6, que são normais.' }
        ],
        note: 'QRS estreito, sem bloqueio, progressão de R normal e sem Q patológica.',
        conclusion: 'QRS de 90 ms, morfologia normal, progressão de R adequada, sem ondas Q patológicas.',
        alts: [
          { key: 'rbbb', short: 'BRD', title: 'rSR’ em V1, QRS ≥ 120 ms', where: 'V1, D1 e V6', look: 'rSR’ (orelha de coelho) em V1–V2 e S larga e empastada em D1, aVL e V6. QRS de 110–119 ms com o mesmo padrão = BRD incompleto.', means: 'bloqueio de ramo direito.', o: { rbbb: 1, ta: -0.15 } },
          { key: 'lbbb', short: 'BRE', title: 'QRS largo com R entalhada em V6', where: 'D1, aVL, V5 e V6', look: 'QRS ≥ 120 ms, R larga e entalhada em D1, aVL, V5 e V6, sem q septal, QS ou rS em V1 e T oposta ao QRS.', means: 'bloqueio de ramo esquerdo. BRE novo não equivale sozinho a IAM: use o contexto clínico e Sgarbossa modificado.', o: { lbbb: 1, ta: -0.3 } },
          { key: 'q', short: 'Onda Q', title: 'Onda Q patológica', where: 'derivações de uma mesma parede', look: 'Q ≥ 40 ms, ou ≥ 1 mm de profundidade e ≥ 25% da R, em duas derivações contíguas. Em V2–V3, qualquer Q é suspeita.', means: 'área inativa por infarto prévio. Q isolada em D3 ou aVR pode ser normal.', o: { r: 0.45, s: 0.1, q: 0.5 } },
          { key: 'lvh', short: 'Sobrecarga VE', title: 'Voltagem muito aumentada', where: 'V1, V5 e V6', look: 'S de V1 + R de V5/V6 ≥ 35 mm (Sokolow-Lyon) ou R de aVL + S de V3 > 28 mm em homens e > 20 mm em mulheres (Cornell) ou S mais funda + S de V4 ≥ 28 mm em homens e ≥ 23 mm em mulheres (Peguero-Lo Presti); muitas vezes com infra de ST e T invertida assimétrica (strain).', means: 'sobrecarga ventricular esquerda: hipertensão, estenose aórtica, cardiomiopatia hipertrófica. Voltagem alta isolada em jovem magro pode ser normal.', o: { r: 1.7, ta: -0.2 } },
          { key: 'bdas', short: 'BDASE', title: 'Bloqueio divisional anterossuperior esquerdo', where: 'D1, aVL, D2, D3 e aVF', look: 'qR em D1 e aVL, rS em D2, D3 e aVF com S de D3 maior que S de D2; eixo além de −45°; QRS < 120 ms.', means: 'bloqueio da divisão anterossuperior do ramo esquerdo, o divisional mais comum: hipertensão, doença coronária, doença de Chagas (em que costuma vir com BRD).', o: { trio: [[0.8, 0, 0.3], [0.2, 0.6], [0.15, 0.9]], trioLabels: 'D1 · D2 · D3' } },
          { key: 'bdpi', short: 'BDPIE', title: 'Bloqueio divisional posteroinferior esquerdo', where: 'D1, aVL, D2, D3 e aVF', look: 'rS em D1 e aVL, qR em D2, D3 e aVF com R de D3 maior que R de D2; eixo além de +90°; QRS < 120 ms.', means: 'bloqueio da divisão posteroinferior, raro. É diagnóstico de exclusão: afaste antes sobrecarga de VD, biotipo longilíneo e IAM lateral.', o: { trio: [[0.15, 0.6], [0.7, 0, 0.1], [0.9, 0, 0.15]], trioLabels: 'D1 · D2 · D3' } }
        ] },
      { n: 8, short: 'ST', upper: 'SEGMENTO ST', label: 'Segmento ST', q: 'Há supra ou infradesnivelamento do ST?', intro: 'Meça o ST no ponto J (fim do QRS), comparando com o segmento PR. Supra relevante: ≥ 1 mm em duas derivações contíguas, exceto V2–V3 (homens ≥ 40 anos ≥ 2 mm; < 40 anos ≥ 2,5 mm; mulheres ≥ 1,5 mm). Paredes: inferior (D2, D3, aVF), septal (V1–V2), anterior (V3–V4) e lateral (D1, aVL, V5–V6). Procure também a imagem recíproca.', leads: ALL, waves: { st: 1 }, tags: {},
        crit: [
          { where: 'Todas', text: 'Supra de ST ≥ 1 mm em duas derivações contíguas', leads: ALL, waves: { st: 1 }, exp: 'Não', why: 'O ST está na linha de base no ponto J em todas as derivações.' },
          { where: 'Todas', text: 'Infra de ST horizontal ou descendente', leads: ALL, waves: { st: 1 }, exp: 'Não', why: 'Não há infra.' }
        ],
        note: 'ST isoelétrico em todas as derivações.',
        conclusion: 'Segmento ST sem desnivelamentos.',
        alts: [
          { key: 'ste', short: 'Supra de ST', title: 'Supra de ST em derivações contíguas', where: 'parede: inferior D2/D3/aVF, lateral D1/aVL/V5/V6, anterior V1–V4', look: 'ST elevado a partir do ponto J, ≥ 1 mm em duas derivações contíguas (em V2–V3: ≥ 2 mm em homens ≥ 40 anos, ≥ 2,5 mm em homens < 40 e ≥ 1,5 mm em mulheres), com infra recíproco na parede oposta. Pode ser côncavo ou convexo; o convexo é mais suspeito.', means: 'oclusão coronariana aguda até prova em contrário: reperfusão imediata. Se suspeitar de parede posterior, faça V7–V9; se inferior, V3R–V4R.', o: { st: 0.45 } },
          { key: 'std', short: 'Infra de ST', title: 'Infra de ST horizontal ou descendente', where: 'qualquer parede', look: 'ST ≥ 0,5 mm abaixo da linha de base (segmento PR), horizontal ou descendente, em duas derivações contíguas.', means: 'isquemia subendocárdica, imagem recíproca de um supra ou efeito de digital e de HVE. Infra em V1–V3 com R alta pode ser IAM posterior: faça V7–V9.', o: { st: -0.22, ta: 0.15 } },
          { key: 'dw', short: 'De Winter', title: 'Infra ascendente com T alta em V1–V6', where: 'V1 a V6', look: 'infra do ponto J de 1–3 mm, com ST ascendente e T alta e simétrica em V1–V6; às vezes supra discreto em aVR.', means: 'padrão de De Winter: oclusão aguda da DA proximal sem supra. Trate como IAM com supra (reperfusão imediata).', o: { st: -0.2, ta: 0.75, tw: 0.06 } }
        ] },
      { n: 9, short: 'Onda T', upper: 'ONDA T', label: 'Onda T', q: 'A onda T tem direção, altura e forma normais?', intro: 'A T normal é assimétrica (sobe devagar e desce rápido) e acompanha a direção do QRS. É sempre negativa em aVR e pode ser negativa em V1 e em D3 sem significar doença. Avalie direção, altura e simetria, sempre em derivações contíguas.', leads: ['D2', 'aVR', 'V3', 'V5'], waves: { t: 1 }, tags: { D2: 'T +', aVR: 'T −', V3: 'altura?', V5: 'T +' },
        crit: [
          { where: 'Todas', text: 'Ondas T concordantes com o QRS', leads: ['D1', 'D2', 'aVR', 'V4', 'V5', 'V6'], waves: { t: 1 }, exp: 'Sim', why: 'T positiva onde o QRS é positivo e negativa em aVR. T negativa isolada em V1 também é normal.' },
          { where: 'Todas', text: 'T negativa em duas derivações contíguas, fora de aVR e V1', leads: ['D1', 'D2', 'aVF', 'V2', 'V3', 'V4', 'V5', 'V6'], waves: { t: 1 }, exp: 'Não', why: 'A T é positiva nas paredes inferior, anterior e lateral.' },
          { where: 'V2 a V4', text: 'T alta, estreita e apiculada', leads: ['V2', 'V3', 'V4'], waves: { t: 1 }, exp: 'Não', why: 'A T tem menos de 4 mm, com base larga.' }
        ],
        note: 'T positiva onde o QRS é positivo, de altura normal.',
        conclusion: 'Ondas T de direção, amplitude e morfologia normais.',
        alts: [
          { key: 'tinv', short: 'T invertida', title: 'T negativa e simétrica', where: 'derivações contíguas de uma parede', look: 'T negativa, de ramos simétricos, em duas ou mais derivações contíguas.', means: 'isquemia ou infarto em evolução. Se a T negativa for assimétrica e oposta a um QRS de alta voltagem ou largo, pense em alteração secundária (strain da HVE, bloqueio de ramo).', o: { ta: -0.35 } },
          { key: 'wel', short: 'Wellens', title: 'T bifásica ou profunda em V2–V3', where: 'V2 e V3', look: 'T bifásica (positiva e depois negativa) ou profunda e simétrica, com ST isoelétrico ou < 1 mm, sem Q e com R preservada, muitas vezes já sem dor.', means: 'síndrome de Wellens: estenose crítica da DA proximal. Não faça teste de esforço.', o: { wellens: 1 } },
          { key: 'pt', short: 'T apiculada', title: 'T alta, estreita e pontiaguda', where: 'precordiais', look: 'T em tenda, de base estreita.', means: 'hipercalemia: dose o potássio. Com K mais alto surgem P achatada, QRS largo e ritmo sinusoidal. T alta de base larga nos primeiros minutos de um IAM é a T hiperaguda.', o: { ta: 0.8, tw: 0.04 } },
          { key: 'hiper', short: 'T hiperaguda', title: 'T alta de base larga', where: 'derivações de uma mesma parede', look: 'T alta, larga e volumosa, desproporcional ao QRS, às vezes com o ST começando a subir.', means: 'primeiros minutos de uma oclusão coronariana: repita o ECG em poucos minutos e procure supra.', o: { ta: 0.85, tw: 0.11 } },
          { key: 'flat', short: 'T achatada', title: 'T quase sem altura', where: 'derivações com R alta', look: 'T com menos de 10% da altura da R, quase na linha de base.', means: 'hipocalemia (procure onda U), isquemia ou alteração inespecífica. Interprete com a clínica e os eletrólitos.', o: { ta: 0.05 } }
        ] },
      { n: 10, short: 'QTc', upper: 'INTERVALO QTc E ONDA U', label: 'QTc', q: 'O QT corrigido está normal?', intro: 'Meça do início do QRS ao fim da onda T e corrija pela frequência. A regra de o QT ser menor que metade do RR é só uma triagem e falha em frequências extremas: calcule o QTc.', leads: ['strip', 'D2', 'V5'], waves: { qrs: 1, st: 1, t: 1 }, tags: { strip: 'QT = QRS → fim da T' },
        crit: [
          { where: 'D2 longo', text: 'QT medido ≈ 380 ms', leads: ['strip'], waves: { qrs: 1, st: 1, t: 1 }, exp: 'Sim', why: 'Do início do QRS ao fim da T são ≈ 9,5 quadradinhos (≈ 380 ms). Confira com o compasso.' },
          { where: 'Cálculo', text: 'QTc pela fórmula de Fridericia ≥ 470 ms', leads: ['strip'], waves: { qrs: 1, st: 1, t: 1 }, exp: 'Não', why: 'RR = 0,80 s; Fridericia = 380 / ∛0,80 ≈ 409 ms. Bazett ≈ 425 ms.' },
          { where: 'V5 · D2', text: 'Onda U proeminente', leads: ['V5', 'D2'], waves: { t: 1 }, exp: 'Não', why: 'Não há onda U depois da T.' }
        ],
        note: 'QT de 380 ms a 75 bpm: QTc ≈ 409 ms (Fridericia).',
        conclusion: 'QTc normal (Fridericia ≈ 409 ms; Bazett ≈ 425 ms), sem onda U.',
        alts: [
          { key: 'lqt', short: 'QT longo', title: 'QTc longo (> 450 ms em homens, > 470 ms em mulheres)', where: 'D2 e V5', look: 'T muito afastada do QRS: aqui FC 60 e QT ≈ 560 ms (com FC 60, QTc = QT).', means: 'risco de Torsades de Pointes, maior com QTc ≥ 500 ms: revise drogas, potássio, magnésio e cálcio, e pense em QT longo congênito.', o: { P: [0.1, 1.1, 2.1], qt: 0.46 } },
          { key: 'u', short: 'Onda U', title: 'T achatada com onda U proeminente', where: 'V2 a V4', look: 'T baixa seguida de uma onda U positiva.', means: 'hipocalemia (também bradicardia e alguns antiarrítmicos). T e U fundidas imitam QT longo: meça o QT até o fim da T, não da U.', o: { ta: 0.1, u: 0.18 } }
        ] }
    ];


/** Amplitudes [P, R, S, T] de cada derivação no ECG normal (eixo ≈ +60°). */
export const LEAD_AMPS: Record<Lead, [number, number, number, number]> = {
  D1: [0.1, 0.7, 0.12, 0.22], D2: [0.15, 1.1, 0.12, 0.3], D3: [0.07, 0.5, 0.15, 0.1],
  aVR: [-0.12, 0.12, 0.85, -0.25], aVL: [0.04, 0.35, 0.18, 0.08], aVF: [0.1, 0.8, 0.12, 0.2],
  V1: [0.08, 0.2, 0.95, -0.08], V2: [0.1, 0.4, 1.1, 0.3], V3: [0.1, 0.75, 0.7, 0.35],
  V4: [0.1, 1.2, 0.4, 0.38], V5: [0.1, 1.3, 0.2, 0.32], V6: [0.1, 1.05, 0.1, 0.28],
};

/** Ordem do traçado de 12 derivações (4 colunas × 3 linhas, lida linha a linha). */
export const LEAD_GRID: Lead[] = ['D1', 'aVR', 'V1', 'V4', 'D2', 'aVL', 'V2', 'V5', 'D3', 'aVF', 'V3', 'V6'];
export const LEAD_COLUMN: Record<Lead, number> = { D1: 0, D2: 0, D3: 0, aVR: 1, aVL: 1, aVF: 1, V1: 2, V2: 2, V3: 2, V4: 3, V5: 3, V6: 3 };

const g = (t: number, c: number, w: number) => Math.exp(-(((t - c) / w) ** 2));
/** Ritmo sinusal a 75 bpm: P a cada 800 ms, PR de 160 ms. */
const P_TIMES: number[] = [];
const QRS_TIMES: number[] = [];
for (let c = 0.12; c < 10.6; c += 0.8) { P_TIMES.push(c); QRS_TIMES.push(c + 0.16); }

/** Voltagem (mV) do ECG normal no instante t (s). */
export function ecgValue(t: number, [pa, r, s, ta]: [number, number, number, number]) {
  let y = 0;
  for (const c of P_TIMES) if (Math.abs(t - c) < 0.2) y += pa * g(t, c, 0.045);
  for (const c of QRS_TIMES) {
    if (Math.abs(t - c) < 0.7) y += -0.1 * r * g(t, c - 0.028, 0.011) + r * g(t, c, 0.013) - s * g(t, c + 0.03, 0.014) + ta * g(t, c + 0.33, 0.07);
  }
  return y;
}

/** A que onda pertence o instante t (para pintar P, QRS, ST e T). */
function waveAt(t: number): Wave | '' {
  for (const c of QRS_TIMES) {
    const d = t - c;
    if (d > -0.055 && d < 0.055) return 'qrs';
    if (d >= 0.055 && d < 0.2) return 'st';
    if (d >= 0.2 && d < 0.5) return 't';
  }
  for (const c of P_TIMES) if (Math.abs(t - c) < 0.085) return 'p';
  return '';
}

export type TracePaths = Record<'base' | Wave, string>;

/**
 * Caminhos SVG de uma derivação: o traçado inteiro e, por cima, só os trechos das ondas pintadas.
 * 100 unidades = 1 s (25 mm/s); 30 unidades = 1 mV.
 */
export function trace(amps: [number, number, number, number], t0: number, width: number, base: number, waves: Waves): TracePaths {
  const out: TracePaths = { base: '', p: '', qrs: '', st: '', t: '' };
  const open: Partial<Record<Wave, boolean>> = {};
  for (let x = 0; x <= width; x += 2) {
    const t = t0 + x / 100;
    const pt = `${x + 1} ${(base - ecgValue(t, amps) * 30).toFixed(1)} `;
    out.base += (x === 0 ? 'M' : 'L') + pt;
    const w = waveAt(t);
    for (const k of ['p', 'qrs', 'st', 't'] as Wave[]) {
      if (w === k && waves[k]) { out[k] += (open[k] ? 'L' : 'M') + pt; open[k] = true; } else open[k] = false;
    }
  }
  return out;
}

/** Traçado curto (3 s, 300 × 80) do ECG normal ou de uma alteração, para comparar lado a lado. */
export function synth(o: SynthOpts = {}): string {
  const reg = (start: number, per: number) => { const a: number[] = []; for (let t = start; t < 3.3; t += per) a.push(t); return a; };
  const P = o.P ?? reg(0.15, 0.8);
  const Q = o.Q ?? P.map((x) => x + (o.pr ?? 0.16));
  const pa = o.pa ?? 0.15, r = o.r ?? 1, s = o.s ?? 0.15, ta = o.ta ?? 0.3, tw = o.tw ?? 0.06, w = o.qw ?? 1;
  let d = '';
  for (let x = 0; x <= 300; x += 1.5) {
    let t = x / 100, y = 0, rr = r, ss = s, qq = o.q, PP = P, QQ = Q;
    if (o.trio) { const i = Math.min(2, Math.floor(t)); t -= i; [rr, ss, qq] = o.trio[i]; PP = [0.28]; QQ = [0.45]; }
    for (const c of PP) y += o.bifid ? 0.13 * (g(t, c - 0.035, 0.03) + g(t, c + 0.035, 0.03)) : pa * g(t, c, o.pw ?? 0.045);
    for (const c of QQ) {
      if (Math.abs(t - c) > 0.9) continue;
      if (o.rbbb) y += 0.3 * g(t, c, 0.012) - 0.55 * g(t, c + 0.035, 0.014) + 0.8 * g(t, c + 0.085, 0.02);
      else if (o.lbbb) y += 0.85 * g(t, c, 0.03) + 0.85 * g(t, c + 0.065, 0.03);
      else y += -(qq ?? 0.1 * rr) * g(t, c - (qq ? 0.035 : 0.028) * w, (qq ? 0.016 : 0.011) * w) + rr * g(t, c, 0.013 * w) - ss * g(t, c + 0.03 * w, 0.014 * w);
      if (o.delta) y += 0.3 * g(t, c - 0.045, 0.028);
      if (o.st) y += o.st * g(t, c + 0.15, 0.075);
      const tc = c + (o.qt ?? 0.28) * (w > 1 ? 1.2 : 1);
      y += o.wellens ? 0.2 * g(t, tc - 0.07, 0.04) - 0.5 * g(t, tc + 0.04, 0.055) : ta * g(t, tc, tw);
      if (o.u) y += o.u * g(t, tc + 0.22, 0.05);
    }
    if (o.fib) y += 0.045 * (Math.sin(t * 41) + Math.sin(t * 57 + 1) + Math.sin(t * 33 + 2));
    if (o.flutter) { const ph = (t / 0.2) % 1; y += 0.3 * (ph < 0.8 ? -ph / 0.8 : -(1 - ph) / 0.2) + 0.15; }
    if (o.noise) y += 0.07 * Math.sin(t * 190) + 0.05 * Math.sin(t * 97) + 0.04 * Math.sin(t * 13);
    if (o.inv) y = -y;
    d += `${x === 0 ? 'M' : 'L'}${x} ${(50 - y * 26).toFixed(1)} `;
  }
  return d;
}

/** O mesmo ECG normal (D2) no formato curto de `synth`. */
export function patientStrip(): string {
  let d = '';
  for (let x = 0; x <= 300; x += 1.5) d += `${x === 0 ? 'M' : 'L'}${x} ${(50 - ecgValue(x / 100, LEAD_AMPS.D2) * 26).toFixed(1)} `;
  return d;
}

export const LAUDO_REFERENCIA = {
  texto:
    'Ritmo sinusal regular, frequência cardíaca de 75 bpm. Eixo elétrico normal (≈ +60°). Ondas P normais. PR de 160 ms. QRS de 90 ms, com morfologia e progressão de R normais, sem ondas Q patológicas. Segmento ST e ondas T sem alterações. QTc de ≈ 409 ms (Fridericia).',
  impressao: 'eletrocardiograma dentro dos limites da normalidade. Sempre correlacionar com a clínica e comparar com ECG anterior, quando houver.',
  resumo: 'ritmo sinusal, FC 75 bpm, eixo +60°, PR 160 ms, QRS 90 ms, ST e T normais, QTc 409 ms. ECG normal.',
};
