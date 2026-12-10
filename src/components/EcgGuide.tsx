import React, { Suspense, lazy, useMemo, useState } from 'react';
import { Activity, AlertTriangle, ArrowRight, Check, ChevronLeft, Compass, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { Brand } from './Brand';
import { FloatingHeader, PageGlow, headerLink } from './PageChrome';
import {
  ECG_STEPS, LAUDO_REFERENCIA, LEAD_AMPS, LEAD_COLUMN, LEAD_GRID,
  patientStrip, synth, trace, type Spot, type TracePaths, type Wave, type Waves,
} from '../data/ecg';
import { cn } from '../lib/utils';

// Casos com traçados reais: carregados só quando o aluno abre.
const EcgCasos = lazy(() => import('./EcgCasos'));

interface EcgGuideProps {
  onHome: () => void;
}

/** Cor de cada onda pintada no traçado (a mesma da legenda). */
const WAVE_COLORS: Record<Wave, string> = {
  p: 'var(--color-violet)',
  qrs: 'var(--color-accent-coral)',
  st: 'var(--color-accent-amber)',
  t: 'var(--color-primary-ink)',
};
const WAVE_NAMES: Record<Wave, string> = { p: 'P', qrs: 'QRS', st: 'ST', t: 'T' };
const WAVES: Wave[] = ['p', 'qrs', 'st', 't'];
const TOTAL_STEPS = ECG_STEPS.length + 1; // + laudo

type Judgements = Record<number, Record<number, 'Sim' | 'Não'>>;

/** Uma derivação do traçado: o ECG em preto e, por cima, as ondas pintadas. */
const TracePath: React.FC<{ paths: TracePaths }> = ({ paths }) => (
  <>
    <path d={paths.base} fill="none" stroke="#1c1c24" strokeWidth={1.2} strokeLinejoin="round" />
    {(['st', 't', 'qrs', 'p'] as Wave[]).map((w) =>
      paths[w] ? <path key={w} d={paths[w]} fill="none" stroke={WAVE_COLORS[w]} strokeWidth={3} strokeLinecap="round" /> : null
    )}
  </>
);

const MiniStrip: React.FC<{ d: string; label: string; tone: 'normal' | 'alt' }> = ({ d, label, tone }) => (
  <div className="flex items-center gap-3">
    <span className={cn('w-20 shrink-0 text-xs font-bold', tone === 'normal' ? 'text-primary-ink' : 'text-accent-coral')}>{label}</span>
    <div className={cn('ecg-paper grow rounded-lg', tone === 'alt' && 'ring-2 ring-accent-coral/40')}>
      <svg viewBox="0 0 300 80" aria-hidden className="block w-full">
        <path d={d} fill="none" stroke={tone === 'normal' ? '#1c1c24' : 'var(--color-accent-coral)'} strokeWidth={1.6} />
      </svg>
    </div>
  </div>
);

export const EcgGuide: React.FC<EcgGuideProps> = ({ onHome }) => {
  const [started, setStarted] = useState(false);
  const [casos, setCasos] = useState(false);
  const [guided, setGuided] = useState(true);
  const [step, setStep] = useState(1);
  const [focus, setFocus] = useState<number | null>(null);
  const [judg, setJudg] = useState<Judgements>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [tab, setTab] = useState<Record<number, string>>({});
  const [paint, setPaint] = useState<Waves | null>(null);
  const [caliper, setCaliper] = useState<number[]>([]);
  const [laudo, setLaudo] = useState('');
  const [showGab, setShowGab] = useState(false);
  const [qt, setQt] = useState('380');
  const [fc, setFc] = useState('75');

  const isLaudo = step === TOTAL_STEPS;
  const cur = ECG_STEPS[Math.min(step, ECG_STEPS.length) - 1];
  const isChecked = !!checked[cur.n];
  const answers = judg[cur.n] ?? {};
  const focused = focus !== null && !isLaudo ? cur.crit[focus] : null;

  // O que acende no traçado: o critério clicado, senão a etapa. Sem guia, só depois de verificar.
  const showHighlight = !isLaudo && (guided || isChecked);
  const lit: Spot[] = showHighlight ? (focused ? focused.leads : cur.leads) : [];
  let waves: Waves = !showHighlight ? {} : focused ? focused.waves : cur.waves;
  if (paint) waves = paint;
  const tags = showHighlight && !focused ? cur.tags : {};
  const anyLit = lit.length > 0;

  const cells = useMemo(
    () => LEAD_GRID.map((lead) => ({ lead, paths: trace(LEAD_AMPS[lead], LEAD_COLUMN[lead] * 2.5, 248, 62, waves) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(waves)]
  );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const strip = useMemo(() => trace(LEAD_AMPS.D2, 0, 1000, 62, waves), [JSON.stringify(waves)]);
  const normalStrip = useMemo(() => synth(), []);
  const patient = useMemo(() => patientStrip(), []);

  const goTo = (n: number) => {
    setStep(n);
    setFocus(null);
    setPaint(null);
    setCaliper([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answer = (i: number, v: 'Sim' | 'Não') => {
    if (isChecked) return;
    setJudg({ ...judg, [cur.n]: { ...answers, [i]: v } });
    setFocus(i);
    setPaint(null);
  };

  const answered = Object.keys(answers).length;
  const total = cur.crit.length;
  const nCorrect = cur.crit.filter((k, i) => answers[i] === k.exp).length;

  const tabKey = tab[cur.n] ?? 'normal';
  const alt = cur.alts.find((a) => a.key === tabKey);
  const altStrip = useMemo(() => (alt ? synth(alt.o) : ''), [alt]);

  const scoreOf = (n: number) => {
    const s = ECG_STEPS[n - 1];
    const j = judg[n] ?? {};
    return s.crit.filter((k, i) => j[i] === k.exp).length;
  };
  const findings = ECG_STEPS.filter((s) => checked[s.n]).map((s) => ({
    label: s.label,
    text: s.conclusion,
    score: `${scoreOf(s.n)}/${s.crit.length}`,
  }));
  const totalOk = ECG_STEPS.reduce((acc, s) => acc + scoreOf(s.n), 0);
  const totalAll = ECG_STEPS.reduce((acc, s) => acc + s.crit.length, 0);

  const measure = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1000, ((e.clientX - r.left) / r.width) * 1000));
    setCaliper(caliper.length >= 2 ? [x] : [...caliper, x]);
  };
  const caliperMs = caliper.length === 2 ? Math.round(Math.abs(caliper[1] - caliper[0]) * 10) : null;

  const qtN = Number(qt) || 0;
  const rr = 60 / (Number(fc) || 1);

  const restart = () => {
    setStarted(false);
    setStep(1);
    setFocus(null);
    setJudg({});
    setChecked({});
    setTab({});
    setPaint(null);
    setCaliper([]);
    setLaudo('');
    setShowGab(false);
    window.scrollTo(0, 0);
  };

  if (casos) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-bg" />}>
        <EcgCasos
          onBack={() => {
            setCasos(false);
            window.scrollTo(0, 0);
          }}
          onHome={onHome}
        />
      </Suspense>
    );
  }

  return (
    <div className="relative min-h-screen bg-bg overflow-x-clip">
      <PageGlow />
      <FloatingHeader>
        <Brand onClick={onHome} />
        <div className="flex items-center gap-1">
          {started && (
            <button type="button" onClick={restart} className={headerLink}>
              <RotateCcw size={15} />
              <span className="hidden sm:inline">Recomeçar</span>
            </button>
          )}
          <button type="button" onClick={onHome} className={headerLink}>
            <ChevronLeft size={16} />
            Início
          </button>
        </div>
      </FloatingHeader>

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-20">
        {!started ? (
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <section className="lg:col-span-7 rounded-[1.75rem] bg-white border border-line p-6 sm:p-10 shadow-[0_20px_50px_-36px_oklch(30%_0.08_200/0.5)]">
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-lime px-2.5 py-1 text-ink">NOVO</span>
                <span className="rounded-full bg-primary-soft px-2.5 py-1 text-primary-ink">Um ECG, todas as etapas</span>
                <span className="rounded-full bg-coral-soft px-2.5 py-1 text-accent-coral">Alertas de alterações em cada etapa</span>
              </div>
              <h1 className="mt-5 text-4xl sm:text-6xl font-extrabold tracking-[-0.04em]">
                Guia de <span className="text-gradient">ECG</span>
              </h1>
              <p className="mt-4 text-lg text-ink-2 leading-relaxed max-w-xl">
                Analise um ECG normal do começo ao fim, na ordem: técnica, ritmo, frequência, eixo, P, PR, QRS, ST, T e
                QTc. Em cada etapa, abas de alerta mostram como cada alteração apareceria no traçado e o que ela
                representa. No final, você escreve o laudo.
              </p>

              <p className="mt-8 text-xs font-bold uppercase tracking-wider text-muted">Como você quer fazer?</p>
              <div className="mt-3 grid sm:grid-cols-2 gap-3">
                {[
                  { on: guided, set: () => setGuided(true), icon: Eye, title: 'Com guia', text: 'O traçado mostra onde olhar em cada etapa' },
                  { on: !guided, set: () => setGuided(false), icon: EyeOff, title: 'Sem guia', text: 'Você procura; o destaque só aparece na correção' },
                ].map(({ on, set, icon: Icon, title, text }) => (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={on}
                    onClick={set}
                    className={cn(
                      'text-left rounded-[1.25rem] border-[1.5px] px-4 py-4 transition-all',
                      on ? 'border-primary bg-primary-soft shadow-[0_0_0_4px_oklch(68%_0.2_160/0.14)]' : 'border-line bg-white hover:border-ink/15'
                    )}
                  >
                    <span className={cn('flex items-center gap-2 font-semibold', on ? 'text-primary-ink' : 'text-ink')}>
                      <Icon size={17} />
                      {title}
                    </span>
                    <span className="block mt-1 text-sm text-muted">{text}</span>
                  </button>
                ))}
              </div>

              <button type="button" onClick={() => setStarted(true)} className="btn btn-primary mt-8 text-base px-7 py-4">
                Iniciar avaliação
                <ArrowRight size={18} />
              </button>
            </section>

            <aside className="lg:col-span-5 rounded-[1.75rem] bg-ink text-white p-6 sm:p-8 flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-wider text-white/60">O que você vai fazer</p>
              <p className="font-heading text-2xl font-bold">11 etapas: 10 de análise e o laudo final</p>
              <ol className="grid grid-cols-2 gap-2 text-sm">
                {ECG_STEPS.map((s) => (
                  <li key={s.n} className="rounded-xl bg-white/10 px-3 py-2">
                    <span className="font-semibold tabular-nums">{s.n}</span> · {s.label}
                  </li>
                ))}
                <li className="rounded-xl bg-primary px-3 py-2 font-semibold">{TOTAL_STEPS} · Laudo</li>
              </ol>
              <div className="ecg-paper rounded-xl overflow-hidden mt-1">
                <svg viewBox="0 0 300 80" aria-hidden className="block w-full">
                  <path d={patient} fill="none" stroke="#1c1c24" strokeWidth={1.5} />
                </svg>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                Em cada etapa você confere critérios direto no traçado, vê as ondas pintadas e abre as abas de alerta
                para comparar o normal com cada alteração.
              </p>
            </aside>

            <button
              type="button"
              onClick={() => {
                setCasos(true);
                window.scrollTo(0, 0);
              }}
              className="lg:col-span-12 group text-left rounded-[1.75rem] bg-white border border-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 hover:border-primary/40 hover:shadow-[0_20px_50px_-36px_oklch(30%_0.08_200/0.5)] transition-all"
            >
              <span className="shrink-0 grid place-items-center w-14 h-14 rounded-2xl bg-coral-soft text-accent-coral">
                <Activity size={28} />
              </span>
              <span className="grow">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-2xl font-extrabold">Casos reais</span>
                  <span className="rounded-full bg-lime px-2.5 py-1 text-xs font-semibold text-ink">NOVO</span>
                </span>
                <span className="block mt-1 text-ink-2 leading-relaxed">
                  ECGs de pacientes de verdade, em tela cheia: arritmias, bloqueios, sobrecargas e infartos com supra (qual
                  parede?). Você avalia etapa por etapa, escreve o laudo e compara com o laudo verdadeiro. Com ou sem os
                  balões de dica.
                </span>
              </span>
              <span className="btn btn-primary shrink-0">
                Ver casos
                <ArrowRight size={18} />
              </span>
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm text-muted">ECG de referência: homem, 30 anos, exame admissional, assintomático</p>
                <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">
                  {isLaudo ? 'Laudo final' : `Etapa ${cur.n} · ${cur.label}`}
                </h1>
              </div>
              <span className="rounded-full bg-white border border-line px-3.5 py-1.5 text-sm font-medium text-ink-2">
                {guided ? 'Modo com guia' : 'Modo sem guia'}
              </span>
            </div>

            <nav aria-label="Etapas" className="mt-5 flex flex-wrap gap-2">
              {[...ECG_STEPS.map((s) => ({ n: s.n, short: s.short })), { n: TOTAL_STEPS, short: 'Laudo' }].map((s) => {
                const active = s.n === step;
                const done = !!checked[s.n];
                return (
                  <button
                    key={s.n}
                    type="button"
                    aria-current={active ? 'step' : undefined}
                    onClick={() => goTo(s.n)}
                    className={cn(
                      'rounded-full px-3.5 py-2 text-sm border transition-all flex items-center gap-1.5',
                      active
                        ? 'bg-ink text-white border-ink'
                        : done
                        ? 'bg-primary-soft text-primary-ink border-primary/30'
                        : 'bg-white text-ink-2 border-line hover:border-ink/20'
                    )}
                  >
                    {done && !active ? <Check size={13} strokeWidth={3} /> : <span className="font-bold tabular-nums">{s.n}</span>}
                    {s.short}
                  </button>
                );
              })}
            </nav>

            {/* Traçado */}
            <section className="mt-5 rounded-[1.5rem] bg-white border border-line overflow-hidden shadow-[0_20px_50px_-36px_oklch(30%_0.08_200/0.5)]">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-line">
                <p className="text-sm text-muted">
                  <span className="font-semibold text-ink">ECG de 12 derivações</span> · 25 mm/s · 10 mm/mV
                </p>
                <div role="group" aria-label="Pintar ondas" className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-muted mr-1">Pintar:</span>
                  {WAVES.map((w) => {
                    const on = !!waves[w];
                    return (
                      <button
                        key={w}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setPaint({ ...waves, [w]: on ? 0 : 1 })}
                        className={cn(
                          'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors',
                          on ? 'bg-bg-2 text-ink border-ink/25' : 'bg-white text-muted border-line'
                        )}
                      >
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: WAVE_COLORS[w] }} />
                        {WAVE_NAMES[w]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[760px]">
                  <div className="grid grid-cols-4">
                    {cells.map(({ lead, paths }) => {
                      const on = lit.includes(lead);
                      return (
                        <div
                          key={lead}
                          className={cn(
                            'ecg-paper relative border-r border-b border-[#f3c9d1] transition-opacity duration-300',
                            on ? 'z-[1] shadow-[inset_0_0_0_3px_var(--color-primary)]' : anyLit && 'opacity-30'
                          )}
                        >
                          <span className={cn('absolute top-1.5 left-2 rounded-md px-1.5 py-0.5 text-xs font-bold', on ? 'bg-primary text-white' : 'text-[#a3203a]')}>
                            {lead}
                          </span>
                          {on && tags[lead] && (
                            <span className="absolute top-1.5 right-2 rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-white">{tags[lead]}</span>
                          )}
                          <svg viewBox="0 0 250 100" aria-hidden className="block w-full">
                            <TracePath paths={paths} />
                          </svg>
                        </div>
                      );
                    })}
                  </div>
                  <div
                    className={cn(
                      'ecg-paper relative transition-opacity duration-300',
                      lit.includes('strip') ? 'z-[1] shadow-[inset_0_0_0_3px_var(--color-primary)]' : anyLit && 'opacity-30'
                    )}
                  >
                    <span className={cn('absolute top-1.5 left-2 rounded-md px-1.5 py-0.5 text-xs font-bold pointer-events-none', lit.includes('strip') ? 'bg-primary text-white' : 'text-[#a3203a]')}>
                      D2 longo
                    </span>
                    {lit.includes('strip') && tags.strip && (
                      <span className="absolute top-1.5 right-2 rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-white pointer-events-none">{tags.strip}</span>
                    )}
                    <button
                      type="button"
                      onClick={measure}
                      aria-label="Compasso: clique em dois pontos do D2 longo para medir o intervalo"
                      className="block w-full cursor-crosshair rounded-none"
                    >
                      <svg viewBox="0 0 1000 100" aria-hidden className="block w-full">
                        <TracePath paths={strip} />
                        {caliper.map((x, i) => (
                          <line key={i} x1={x} x2={x} y1={4} y2={96} stroke="var(--color-accent-amber)" strokeWidth={2} strokeDasharray="4 3" />
                        ))}
                        {caliper.length === 2 && (
                          <line x1={caliper[0]} x2={caliper[1]} y1={10} y2={10} stroke="var(--color-accent-amber)" strokeWidth={2} />
                        )}
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-t border-line text-sm text-muted">
                <p className="flex items-center gap-1.5">
                  <Compass size={15} className="text-accent-amber" aria-hidden />
                  <span className="font-semibold text-ink">Compasso:</span>
                  {caliperMs === null
                    ? caliper.length === 1
                      ? 'agora clique no segundo ponto.'
                      : 'clique em dois pontos do D2 longo para medir.'
                    : `${caliperMs} ms (${(caliperMs / 200).toFixed(1).replace('.', ',')} quadrados grandes) → ${Math.round(60000 / Math.max(caliperMs, 1))} bpm se for um ciclo.`}
                </p>
                <p className="flex flex-wrap gap-x-3">
                  {WAVES.map((w) => (
                    <span key={w}>
                      {w === 'p' ? 'Onda P' : WAVE_NAMES[w]} <span className="font-semibold" style={{ color: WAVE_COLORS[w] }}>■</span>
                    </span>
                  ))}
                </p>
              </div>
            </section>

            {!isLaudo ? (
              <div className="mt-5 grid lg:grid-cols-12 gap-5 items-start">
                {/* Etapa */}
                <section className="lg:col-span-7 rounded-[1.5rem] bg-white border border-line p-5 sm:p-7">
                  <p className="text-xs font-bold tracking-wider text-primary-ink">
                    ETAPA {cur.n} DE {TOTAL_STEPS} · {cur.upper}
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">{cur.q}</h2>
                  <p className="mt-2 text-ink-2 leading-relaxed">{cur.intro}</p>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">
                    Avalie no traçado · toque no critério para ver onde olhar
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {cur.crit.map((k, i) => {
                      const v = answers[i];
                      const ok = v === k.exp;
                      const isFocus = focus === i;
                      return (
                        <div
                          key={i}
                          className={cn(
                            'rounded-[1.1rem] border-[1.5px] px-4 py-3 transition-colors',
                            isChecked
                              ? ok
                                ? 'border-accent-green/40 bg-primary-soft'
                                : 'border-accent-coral/40 bg-coral-soft'
                              : isFocus
                              ? 'border-primary bg-primary-soft/60'
                              : 'border-line bg-bg'
                          )}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              aria-pressed={isFocus}
                              onClick={() => { setFocus(isFocus ? null : i); setPaint(null); }}
                              className="flex-1 min-w-[14rem] text-left flex items-baseline gap-2.5 py-1"
                            >
                              <span className="text-xs font-bold text-primary-ink whitespace-nowrap">{k.where}</span>
                              <span className="font-medium text-ink leading-snug">{k.text}</span>
                            </button>
                            <div role="group" aria-label="Sua avaliação" className="flex gap-1.5">
                              {(['Sim', 'Não'] as const).map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  aria-pressed={v === opt}
                                  disabled={isChecked}
                                  onClick={() => answer(i, opt)}
                                  className={cn(
                                    'min-w-14 rounded-full px-4 py-2 text-sm font-semibold border transition-colors',
                                    v === opt ? 'bg-ink text-white border-ink' : 'bg-white text-ink-2 border-line-2 hover:border-ink/30',
                                    isChecked && 'cursor-default'
                                  )}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                          {isChecked && (
                            <p className={cn('mt-2 text-sm leading-relaxed', ok ? 'text-ink-2' : 'text-ink')}>
                              <strong>{ok ? 'Certo.' : `Resposta: ${k.exp}.`}</strong> {k.why}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!isChecked ? (
                    <button
                      type="button"
                      disabled={answered < total}
                      onClick={() => { setChecked({ ...checked, [cur.n]: true }); setFocus(null); setPaint(null); }}
                      className={cn('btn w-full mt-5', answered < total ? 'bg-bg-2 text-muted cursor-not-allowed' : 'bg-ink text-white hover:bg-ink-2')}
                    >
                      {answered < total ? `Responda os critérios (${answered} de ${total})` : 'Verificar minhas respostas'}
                    </button>
                  ) : (
                    <>
                      <div className="mt-5 rounded-[1.1rem] bg-ink text-white px-5 py-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-white/60">
                          Conclusão desta etapa · {nCorrect} de {total} critérios certos
                        </p>
                        <p className="mt-1.5 font-medium leading-relaxed">{cur.conclusion}</p>
                      </div>
                      <button type="button" onClick={() => goTo(step + 1)} className="btn btn-primary w-full mt-3">
                        {step >= ECG_STEPS.length ? 'Ir para o laudo' : `Próxima etapa: ${ECG_STEPS[step].label}`}
                        <ArrowRight size={17} />
                      </button>
                    </>
                  )}

                  {cur.short === 'QTc' && (
                    <div className="mt-5 rounded-[1.1rem] border border-dashed border-line-2 p-4">
                      <p className="font-semibold">Calculadora de QTc</p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <label className="flex flex-col gap-1 text-xs font-semibold text-ink-2">
                          QT medido (ms)
                          <input type="number" inputMode="numeric" value={qt} onChange={(e) => setQt(e.target.value)} className="w-28 rounded-xl border border-line-2 px-3 py-2 text-base text-ink" />
                        </label>
                        <label className="flex flex-col gap-1 text-xs font-semibold text-ink-2">
                          FC (bpm)
                          <input type="number" inputMode="numeric" value={fc} onChange={(e) => setFc(e.target.value)} className="w-28 rounded-xl border border-line-2 px-3 py-2 text-base text-ink" />
                        </label>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                        <span>RR <strong className="tabular-nums">{rr.toFixed(2).replace('.', ',')} s</strong></span>
                        <span>Bazett <strong className="text-lg tabular-nums">{Math.round(qtN / Math.sqrt(rr))} ms</strong></span>
                        <span>Fridericia <strong className="text-lg tabular-nums">{Math.round(qtN / Math.cbrt(rr))} ms</strong></span>
                      </div>
                      <p className="mt-2 text-xs text-muted leading-relaxed">
                        Bazett subestima o QTc na bradicardia e superestima na taquicardia. QTc ≥ 500 ms aumenta o risco de Torsades de Pointes.
                      </p>
                    </div>
                  )}
                </section>

                {/* Abas de alerta */}
                <aside className="lg:col-span-5 rounded-[1.5rem] bg-white border border-line overflow-hidden">
                  <div className="px-5 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent-coral">Alertas desta etapa</p>
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      Este ECG é normal. Cada aba mostra uma alteração que poderia aparecer aqui e o que ela representa.
                    </p>
                  </div>
                  <div role="tablist" aria-label="Alterações desta etapa" className="flex flex-wrap gap-1.5 px-5 py-4 border-b border-line">
                    {[{ key: 'normal', short: 'Este ECG: normal' }, ...cur.alts].map((a) => {
                      const on = a.key === tabKey;
                      const normal = a.key === 'normal';
                      return (
                        <button
                          key={a.key}
                          type="button"
                          role="tab"
                          aria-selected={on}
                          onClick={() => setTab({ ...tab, [cur.n]: a.key })}
                          className={cn(
                            'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold border transition-colors',
                            normal
                              ? on ? 'bg-primary text-white border-primary' : 'bg-primary-soft text-primary-ink border-primary/25'
                              : on ? 'bg-accent-coral text-white border-accent-coral' : 'bg-coral-soft text-accent-coral border-accent-coral/25'
                          )}
                        >
                          {normal ? <Check size={13} strokeWidth={3} /> : <AlertTriangle size={13} strokeWidth={2.4} />}
                          {a.short}
                        </button>
                      );
                    })}
                  </div>
                  <div role="tabpanel" className="p-5 space-y-4">
                    <h3 className={cn('text-xl font-extrabold', alt ? 'text-accent-coral' : 'text-primary-ink')}>
                      {alt ? alt.title : 'Neste ECG está tudo normal'}
                    </h3>
                    <div className="rounded-[1.1rem] bg-bg-2 p-3 space-y-2">
                      <MiniStrip d={normalStrip} label="Normal" tone="normal" />
                      {alt && <MiniStrip d={altStrip} label="Alteração" tone="alt" />}
                      {alt?.o.trio && <p className="pl-[5.75rem] text-xs text-muted">Na alteração: {alt.o.trioLabels ?? 'D1 · aVF · D2'}, da esquerda para a direita</p>}
                    </div>
                    {alt ? (
                      <div className="space-y-2.5 text-sm leading-relaxed text-ink-2">
                        <p><strong className="text-ink">Como aparece:</strong> {alt.look}</p>
                        <p className="rounded-xl bg-coral-soft px-3.5 py-3">
                          <strong className="text-accent-coral">O que representa:</strong> {alt.means}
                        </p>
                        <p><strong className="text-ink">Onde procurar:</strong> {alt.where}</p>
                      </div>
                    ) : (
                      <p className="rounded-xl bg-primary-soft px-3.5 py-3 text-sm leading-relaxed text-ink-2">
                        <strong className="text-primary-ink">Neste ECG:</strong> {cur.note}
                      </p>
                    )}
                  </div>
                </aside>
              </div>
            ) : (
              <div className="mt-5 grid lg:grid-cols-12 gap-5 items-start">
                <section className="lg:col-span-7 rounded-[1.5rem] bg-white border border-line p-5 sm:p-7">
                  <p className="text-xs font-bold tracking-wider text-primary-ink">ETAPA 10 DE 10 · LAUDO</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">Escreva seu laudo</h2>
                  <p className="mt-2 text-ink-2 leading-relaxed">
                    Use as conclusões das etapas ao lado, na mesma ordem da análise, e termine com a impressão diagnóstica.
                  </p>
                  <label htmlFor="ecg-laudo" className="block mt-5 text-sm font-semibold">Laudo</label>
                  <textarea
                    id="ecg-laudo"
                    value={laudo}
                    onChange={(e) => setLaudo(e.target.value)}
                    rows={7}
                    className="mt-1.5 w-full rounded-[1.1rem] border border-line-2 bg-white px-4 py-3 leading-relaxed text-ink resize-y"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setLaudo(findings.map((f) => f.text).join('\n') + '\n\nImpressão: ')}
                      className="btn btn-ghost"
                    >
                      Montar rascunho com minhas conclusões
                    </button>
                    <button type="button" onClick={() => setShowGab(true)} className="btn btn-primary">
                      Entregar e ver o laudo de referência
                    </button>
                  </div>
                  {showGab && (
                    <div className="mt-5 rounded-[1.25rem] bg-primary-soft border border-primary/20 p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-heading text-2xl font-extrabold text-primary-ink">ECG normal</p>
                        <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-primary-ink tabular-nums">
                          {totalOk} de {totalAll} critérios certos
                        </span>
                      </div>
                      <p className="leading-relaxed text-ink">{LAUDO_REFERENCIA.texto}</p>
                      <p className="leading-relaxed text-ink"><strong>Impressão:</strong> {LAUDO_REFERENCIA.impressao}</p>
                      <p className="text-sm text-ink-2"><strong>Laudo em uma linha:</strong> {LAUDO_REFERENCIA.resumo}</p>
                    </div>
                  )}
                </section>
                <aside className="lg:col-span-5 rounded-[1.5rem] bg-white border border-line p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">Suas conclusões por etapa</p>
                  {findings.length === 0 ? (
                    <p className="mt-3 text-sm text-muted">Nenhuma etapa verificada ainda. Volte às etapas pela barra acima.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-line">
                      {findings.map((f) => (
                        <li key={f.label} className="py-2.5">
                          <p className="text-xs font-bold text-muted">{f.label} · {f.score} critérios</p>
                          <p className="text-sm leading-relaxed">{f.text}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </aside>
              </div>
            )}

            <p className="mt-6 text-xs text-muted">
              Traçados gerados para fins didáticos. Em emergência, sinais de risco imediato (supra de ST, arritmia instável) têm prioridade sobre a ordem das etapas.
            </p>
          </>
        )}
      </main>
    </div>
  );
};
