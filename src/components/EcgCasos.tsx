import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, Eye, EyeOff, Maximize2, Minimize2, RotateCcw, Shuffle, X } from 'lucide-react';
import { Brand } from './Brand';
import { FloatingHeader, PageGlow, headerLink } from './PageChrome';
import { CASOS_CREDITO, CASOS_ECG, CASO_ETAPAS, baloesDaEtapa, etapasDoCaso, explicacaoDaEtapa, type CasoEcg, type CasoLead } from '../data/ecgCasos';
import { cn } from '../lib/utils';

interface EcgCasosProps {
  onBack: () => void;
  onHome: () => void;
}

type Sinal = Record<CasoLead, number[]>;

// Geometria do papel em unidades do SVG: 200 amostras/s, 1 mm = 8 unidades (25 mm/s), 1 mV = 80 (10 mm/mV).
const MARGEM = 48;
const COL = 500;
const LINHA = 240;
const W = MARGEM + COL * 4 + 8;
const H = LINHA * 4;
const GRADE: CasoLead[][] = [
  ['I', 'AVR', 'V1', 'V4'],
  ['II', 'AVL', 'V2', 'V5'],
  ['III', 'AVF', 'V3', 'V6'],
];
const NOME: Record<CasoLead, string> = {
  I: 'D1', II: 'D2', III: 'D3', AVR: 'aVR', AVL: 'aVL', AVF: 'aVF',
  V1: 'V1', V2: 'V2', V3: 'V3', V4: 'V4', V5: 'V5', V6: 'V6', RITMO: 'D2 longo',
};
const STORAGE = 'desimulados:ecg-casos';

/** Retângulo de cada derivação no papel. */
function celula(lead: CasoLead) {
  if (lead === 'RITMO') return { x: MARGEM, y: LINHA * 3, w: COL * 4, h: LINHA };
  for (let r = 0; r < 3; r++) {
    const c = GRADE[r].indexOf(lead);
    if (c >= 0) return { x: MARGEM + c * COL, y: LINHA * r, w: COL, h: LINHA };
  }
  return { x: 0, y: 0, w: 0, h: 0 };
}

function caminho(v: number[], x0: number, base: number) {
  let d = '';
  for (let i = 0; i < v.length; i++) d += `${i ? 'L' : 'M'}${x0 + i} ${base + v[i]}`;
  return d;
}

/**
 * Posição do balão dentro da célula: o ponto que cobre menos traçado. Como conta amostras (tempo),
 * prefere cobrir um pico de R a cobrir o ST, a T ou a linha de base. `acima` = balão acima da linha.
 */
function posicaoBalao(lead: CasoLead, text: string, sinal: Sinal | null, largura: number) {
  const r = celula(lead);
  const longo = lead === 'RITMO';
  const letras = text.length + NOME[lead].length + 2;
  // Tamanho estimado em px (fonte de 12 a 13 px) e convertido para unidades do papel.
  const u = W / largura;
  const w = Math.min(longo ? 448 : Math.min(240, largura * 0.22), 27 + letras * 7.5) * u;
  const h = (17 + 18 * Math.ceil((letras * 7.5) / (w / u - 24))) * u;
  const base = r.y + r.h * 0.55;
  let melhor = { x: r.x + r.w / 2, y: base + 22, acima: false };
  if (!sinal) return melhor;
  const v = sinal[lead];
  let menor = Infinity;
  for (let x = r.x + w / 2 + 8; x <= r.x + r.w - w / 2 - 8; x += 12) {
    for (let y = r.y + 10; y <= r.y + r.h - h - 4; y += 8) {
      // Não cobre o nome da derivação.
      if (x - w / 2 < r.x + 80 && y < r.y + 48 && w < r.w - 100) continue;
      let custo = Math.abs(x - r.x - r.w / 2) / 100;
      const i0 = Math.max(0, Math.floor(x - w / 2 - r.x - 4));
      const i1 = Math.min(v.length - 1, Math.ceil(x + w / 2 - r.x + 4));
      for (let i = i0; i <= i1; i++) {
        const t = base + v[i];
        if (t > y - 6 && t < y + h + 6) custo += 1;
      }
      if (custo < menor) {
        menor = custo;
        melhor = { x, y, acima: y + h / 2 < base };
      }
    }
  }
  return melhor;
}

const calibracao = (y: number) => `M4 ${y}H12V${y - 80}H36V${y}H44`;

function lerFeitos(): Record<number, number> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE) ?? '{}');
  } catch {
    return {};
  }
}

/** Número da etapa: a Parede é um desdobramento da anterior (9b), para a sequência ter sempre 11 etapas. */
function numeroEtapa(etapas: { id: string }[], i: number) {
  const p = etapas.findIndex((e) => e.id === 'parede');
  if (p < 0 || i < p) return `${i + 1}`;
  return i === p ? `${p}b` : `${i}`;
}

const igual = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));

/** Correção de uma etapa: certa se bate com uma das respostas aceitas (no QRS, o conjunto marcado). */
function acertou(caso: CasoEcg, id: (typeof CASO_ETAPAS)[number]['id'], resp: string[] | undefined) {
  if (!resp?.length) return false;
  const aceitas = caso.gabarito[id] ?? [];
  const etapa = CASO_ETAPAS.find((e) => e.id === id)!;
  // Parede: precisa marcar exatamente as paredes acometidas.
  if (etapa.exata) return igual(resp, aceitas);
  if (etapa.multipla) {
    // Toda marcação precisa estar entre as aceitas, e a principal (primeira) precisa estar marcada,
    // salvo quando a principal é "Normal" (aí vale qualquer achado aceito).
    return resp.every((r) => aceitas.includes(r)) && (resp.includes(aceitas[0]) || aceitas[0] === 'Normal');
  }
  return aceitas.includes(resp[0]);
}

const Papel: React.FC<{
  sinal: Sinal | null;
  acesas: CasoLead[];
  baloes: { lead: CasoLead; text: string }[];
}> = ({ sinal, acesas, baloes }) => {
  const traços = useMemo(() => {
    if (!sinal) return null;
    const out: { lead: CasoLead; d: string }[] = [];
    GRADE.forEach((linha, r) =>
      linha.forEach((lead, c) => out.push({ lead, d: caminho(sinal[lead], MARGEM + c * COL, LINHA * r + LINHA * 0.55) }))
    );
    out.push({ lead: 'RITMO', d: caminho(sinal.RITMO, MARGEM, LINHA * 3.55) });
    return out;
  }, [sinal]);
  const papel = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState(1400);
  useEffect(() => {
    const el = papel.current;
    if (!el) return;
    const obs = new ResizeObserver(() => el.clientWidth && setLargura(el.clientWidth));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const posicoes = useMemo(() => baloes.map((b) => posicaoBalao(b.lead, b.text, sinal, largura)), [baloes, sinal, largura]);
  const algumaAcesa = acesas.length > 0;

  return (
    <div ref={papel} className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="ECG de 12 derivações com D2 longo">
        <defs>
          <pattern id="mm" width={8} height={8} patternUnits="userSpaceOnUse" x={MARGEM}>
            <path d="M8 0H0V8" fill="none" stroke="#f6c7d0" strokeWidth={0.8} />
          </pattern>
          <pattern id="cm" width={40} height={40} patternUnits="userSpaceOnUse" x={MARGEM}>
            <rect width={40} height={40} fill="url(#mm)" />
            <path d="M40 0H0V40" fill="none" stroke="#e993a6" strokeWidth={1.6} />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="#fff7f8" />
        <rect width={W} height={H} fill="url(#cm)" />
        {[0, 1, 2, 3].map((r) => (
          <path key={r} d={calibracao(LINHA * r + LINHA * 0.55)} fill="none" stroke="#1c1c24" strokeWidth={2.4} />
        ))}
        {traços ? (
          traços.map(({ lead, d }) => <path key={lead} d={d} fill="none" stroke="#1c1c24" strokeWidth={2.4} strokeLinejoin="round" />)
        ) : (
          <text x={W / 2} y={H / 2} textAnchor="middle" fontSize={40} fill="#a3203a">Carregando o traçado…</text>
        )}
        {GRADE.map((linha, r) =>
          linha.map((lead, c) => (
            <g key={lead}>
              {c > 0 && <path d={`M${MARGEM + c * COL} ${LINHA * r + LINHA * 0.42}v${LINHA * 0.26}`} stroke="#1c1c24" strokeWidth={2.4} />}
              <text x={MARGEM + c * COL + 14} y={LINHA * r + 40} fontSize={30} fontWeight={700} fill="#a3203a">{NOME[lead]}</text>
            </g>
          ))
        )}
        <text x={MARGEM + 14} y={LINHA * 3 + 40} fontSize={30} fontWeight={700} fill="#a3203a">D2</text>
        {algumaAcesa &&
          (['I', 'II', 'III', 'AVR', 'AVL', 'AVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'RITMO'] as CasoLead[]).map((lead) => {
            const r = celula(lead);
            return acesas.includes(lead) ? (
              <rect key={lead} x={r.x + 3} y={r.y + 3} width={r.w - 6} height={r.h - 6} rx={14} fill="none" stroke="var(--color-primary)" strokeWidth={6} />
            ) : (
              <rect key={lead} x={r.x} y={r.y} width={r.w} height={r.h} fill="#ffffff" opacity={0.55} />
            );
          })}
      </svg>
      {baloes.map((b, i) => {
        const pos = posicoes[i];
        return (
          <div
            key={`${b.lead}-${b.text}`}
            className="ecg-balao absolute z-10 w-max pointer-events-none"
            style={{ left: `${(pos.x / W) * 100}%`, top: `${(pos.y / H) * 100}%`, maxWidth: b.lead === 'RITMO' ? '28rem' : 'min(15rem, 22%)', animationDelay: `${i * 0.18}s, ${0.6 + i * 0.18}s` }}
          >
            <div className="relative rounded-2xl bg-ink/90 backdrop-blur-sm px-3 py-2 text-[12px] sm:text-[13px] font-semibold leading-snug text-white shadow-[0_12px_30px_-10px_oklch(20%_0.05_200/0.6)]">
              <span className={cn('absolute left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-ink/90', pos.acima ? '-bottom-1.5' : '-top-1.5')} />
              <span className="text-lime">{NOME[b.lead]}:</span> {b.text}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const EcgCasos: React.FC<EcgCasosProps> = ({ onBack, onHome }) => {
  const [caso, setCaso] = useState<CasoEcg | null>(null);
  const [guiado, setGuiado] = useState(true);
  const [etapa, setEtapa] = useState(0);
  const [resp, setResp] = useState<Record<string, string[]>>({});
  const [verif, setVerif] = useState<Record<string, boolean>>({});
  const [laudo, setLaudo] = useState('');
  const [entregue, setEntregue] = useState(false);
  const [sinal, setSinal] = useState<Sinal | null>(null);
  const [erro, setErro] = useState(false);
  const [cheia, setCheia] = useState(false);
  const [feitos, setFeitos] = useState<Record<number, number>>(lerFeitos);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!caso) return;
    let vivo = true;
    setSinal(null);
    setErro(false);
    fetch(`/ecg/casos/${caso.arquivo}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Sinal) => vivo && setSinal(d))
      .catch(() => vivo && setErro(true));
    return () => {
      vivo = false;
    };
  }, [caso]);

  // Sai da tela cheia do navegador junto com a nossa (Esc ou botão).
  useEffect(() => {
    const sync = () => {
      if (!document.fullscreenElement) setCheia(false);
    };
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const alternarTela = () => {
    if (cheia) {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      setCheia(false);
      return;
    }
    setCheia(true);
    // Em celulares sem tela cheia de elementos (iPhone), fica a sobreposição fixa.
    area.current?.requestFullscreen?.().catch(() => {});
  };

  const abrir = (c: CasoEcg) => {
    setCaso(c);
    setEtapa(0);
    setResp({});
    setVerif({});
    setLaudo('');
    setEntregue(false);
    window.scrollTo(0, 0);
  };

  const ETAPAS = caso ? etapasDoCaso(caso) : CASO_ETAPAS;
  const N_ETAPAS = ETAPAS.length;
  const TOTAL = numeroEtapa(ETAPAS, N_ETAPAS);
  const isLaudo = etapa === N_ETAPAS;
  const cur = ETAPAS[Math.min(etapa, N_ETAPAS - 1)];
  const minha = resp[cur.id] ?? [];
  const conferida = !!verif[cur.id];
  const mostrarBaloes = !isLaudo && (guiado || conferida);
  const baloes = caso && mostrarBaloes ? baloesDaEtapa(caso, cur) : [];
  const acesas = baloes.map((b) => b.lead);

  const marcar = (op: string) => {
    if (conferida) return;
    if (cur.multipla) {
      let novo = minha.includes(op) ? minha.filter((x) => x !== op) : [...minha, op];
      if (op === 'Normal' && !minha.includes(op)) novo = ['Normal'];
      else if (op !== 'Normal') novo = novo.filter((x) => x !== 'Normal');
      setResp({ ...resp, [cur.id]: novo });
    } else setResp({ ...resp, [cur.id]: [op] });
  };

  const acertos = caso ? ETAPAS.filter((e) => acertou(caso, e.id, resp[e.id])).length : 0;

  const entregar = () => {
    if (!caso) return;
    setEntregue(true);
    const novo = { ...feitos, [caso.n]: Math.max(feitos[caso.n] ?? 0, acertos) };
    setFeitos(novo);
    try {
      localStorage.setItem(STORAGE, JSON.stringify(novo));
    } catch {
      /* armazenamento indisponível */
    }
  };

  const rascunho = () =>
    ETAPAS.map((e) => `${e.label}: ${(resp[e.id] ?? ['—']).join(', ')}`).join('\n') + '\n\nConclusão: ';

  const ir = (n: number) => {
    setEtapa(n);
    if (!cheia) area.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // ---------- Escolha do caso ----------
  if (!caso) {
    return (
      <div className="relative min-h-screen bg-bg overflow-x-clip">
        <PageGlow />
        <FloatingHeader>
          <Brand onClick={onHome} />
          <div className="flex items-center gap-1">
            <button type="button" onClick={onBack} className={headerLink}>
              <ChevronLeft size={16} />
              Guia de ECG
            </button>
          </div>
        </FloatingHeader>
        <main className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-20">
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-lime px-2.5 py-1 text-ink">NOVO</span>
            <span className="rounded-full bg-primary-soft px-2.5 py-1 text-primary-ink">{CASOS_ECG.length} ECGs reais</span>
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-[-0.04em]">
            Casos <span className="text-gradient">reais</span> de ECG
          </h1>
          <p className="mt-3 text-lg text-ink-2 leading-relaxed max-w-2xl">
            Analise ECGs de pacientes em 11 passos (técnica, ritmo, FC, eixo, P, PR, QRS, ST, T, QTc e laudo; nos infartos, também a parede acometida). Escreva o seu laudo e só
            depois veja o laudo verdadeiro, com a correção de cada etapa.
          </p>

          <p className="mt-8 text-xs font-bold uppercase tracking-wider text-muted">Como você quer fazer?</p>
          <div className="mt-3 grid sm:grid-cols-2 gap-3 max-w-2xl">
            {[
              { on: guiado, set: () => setGuiado(true), icon: Eye, title: 'Com orientação', text: 'Balões sobem no traçado mostrando onde olhar' },
              { on: !guiado, set: () => setGuiado(false), icon: EyeOff, title: 'Sem orientação', text: 'Você procura sozinho; os balões só aparecem na correção' },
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

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">Escolha um caso</p>
            <button
              type="button"
              onClick={() => abrir(CASOS_ECG[Math.floor(Math.random() * CASOS_ECG.length)])}
              className="btn btn-ghost"
            >
              <Shuffle size={16} />
              Caso aleatório
            </button>
          </div>
          <ul className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CASOS_ECG.map((c) => {
              const nota = feitos[c.n];
              return (
                <li key={c.n}>
                  <button
                    type="button"
                    onClick={() => abrir(c)}
                    className="w-full text-left rounded-[1.25rem] bg-white border border-line px-5 py-4 hover:border-primary/40 hover:shadow-[0_14px_30px_-24px_oklch(30%_0.08_200/0.6)] transition-all"
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-heading text-xl font-extrabold">Caso {c.n}</span>
                      {nota !== undefined && (
                        <span className="flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-primary-ink tabular-nums">
                          <Check size={12} strokeWidth={3} />
                          {nota}/{etapasDoCaso(c).length}
                        </span>
                      )}
                    </span>
                    <span className="block mt-1 text-sm text-muted">{c.paciente}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-xs text-muted max-w-3xl">{CASOS_CREDITO} Gabarito e laudos elaborados para fins didáticos.</p>
        </main>
      </div>
    );
  }

  // ---------- Caso aberto ----------
  const certo = conferida && acertou(caso, cur.id, minha);

  return (
    <div className="relative min-h-screen bg-bg overflow-x-clip">
      <PageGlow />
      <FloatingHeader>
        <Brand onClick={onHome} />
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => abrir(caso)} className={headerLink}>
            <RotateCcw size={15} />
            <span className="hidden sm:inline">Recomeçar</span>
          </button>
          <button type="button" onClick={() => setCaso(null)} className={headerLink}>
            <ChevronLeft size={16} />
            Casos
          </button>
        </div>
      </FloatingHeader>

      <div
        ref={area}
        className={cn(
          'relative',
          cheia ? 'fixed inset-0 z-50 overflow-y-auto bg-bg' : 'pt-6 sm:pt-8 pb-20'
        )}
      >
        <div className={cn('px-3 sm:px-6', cheia ? 'pt-3' : 'max-w-[1400px] mx-auto')}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm text-muted">Caso {caso.n} · {caso.paciente}</p>
              <h1 className={cn('mt-0.5 font-extrabold tracking-[-0.03em]', cheia ? 'text-xl' : 'text-2xl sm:text-3xl')}>
                {isLaudo ? (entregue ? caso.titulo : 'Seu laudo') : `${numeroEtapa(ETAPAS, etapa)}. ${cur.label}: ${cur.pergunta}`}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGuiado(!guiado)}
                aria-pressed={guiado}
                className="rounded-full bg-white border border-line px-3.5 py-1.5 text-sm font-medium text-ink-2 flex items-center gap-1.5"
              >
                {guiado ? <Eye size={15} /> : <EyeOff size={15} />}
                {guiado ? 'Com orientação' : 'Sem orientação'}
              </button>
              <button type="button" onClick={alternarTela} className="rounded-full bg-ink text-white px-3.5 py-1.5 text-sm font-semibold flex items-center gap-1.5">
                {cheia ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                {cheia ? 'Sair da tela cheia' : 'Tela cheia'}
              </button>
            </div>
          </div>

          <nav aria-label="Etapas" className="mt-3 flex flex-wrap gap-1.5">
            {[...ETAPAS.map((e) => e.label), 'Laudo'].map((label, i) => {
              const ativo = i === etapa;
              const id = ETAPAS[i]?.id;
              const feito = id ? !!verif[id] : entregue;
              const ok = id && feito ? acertou(caso, id, resp[id]) : null;
              return (
                <button
                  key={label}
                  type="button"
                  aria-current={ativo ? 'step' : undefined}
                  onClick={() => ir(i)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-sm border transition-all flex items-center gap-1.5',
                    ativo
                      ? 'bg-ink text-white border-ink'
                      : ok === true
                      ? 'bg-primary-soft text-primary-ink border-primary/30'
                      : ok === false
                      ? 'bg-coral-soft text-accent-coral border-accent-coral/30'
                      : 'bg-white text-ink-2 border-line hover:border-ink/20'
                  )}
                >
                  {ok === true && !ativo ? <Check size={13} strokeWidth={3} /> : ok === false && !ativo ? <X size={13} strokeWidth={3} /> : <span className="font-bold tabular-nums">{numeroEtapa(ETAPAS, i)}</span>}
                  {label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* O traçado ocupa a largura toda; no celular, rola para o lado. */}
        <section className={cn('mt-3 bg-white border-y border-line', !cheia && 'sm:mx-6 sm:border sm:rounded-[1.25rem] max-w-[1400px] xl:mx-auto overflow-hidden')}>
          <div className="overflow-x-auto">
            <div className="min-w-[1180px]">
              {erro ? (
                <p className="p-10 text-center text-accent-coral">Não foi possível carregar o traçado. Verifique a conexão e abra o caso de novo.</p>
              ) : (
                <Papel sinal={sinal} acesas={acesas} baloes={baloes} />
              )}
            </div>
          </div>
          <p className="px-4 py-2 text-[11px] text-muted border-t border-line">25 mm/s · 10 mm/mV · {CASOS_CREDITO}</p>
        </section>

        <div className={cn('px-3 sm:px-6 mt-4', !cheia && 'max-w-[1400px] mx-auto')}>
          {!isLaudo ? (
            <section className="rounded-[1.5rem] bg-white border border-line p-5 sm:p-6">
              <p className="text-xs font-bold tracking-wider text-primary-ink">
                ETAPA {numeroEtapa(ETAPAS, etapa)} DE {TOTAL} · {cur.label.toUpperCase()}
                {cur.multipla && ' · MARQUE TUDO O QUE HOUVER'}
              </p>
              <div role="group" aria-label={cur.pergunta} className="mt-3 flex flex-wrap gap-2">
                {cur.opcoes.map((op) => {
                  const marcada = minha.includes(op);
                  const aceita = (caso.gabarito[cur.id] ?? []).includes(op);
                  return (
                    <button
                      key={op}
                      type="button"
                      aria-pressed={marcada}
                      onClick={() => marcar(op)}
                      disabled={conferida}
                      className={cn(
                        'rounded-full border-[1.5px] px-4 py-2 text-sm font-medium transition-all text-left',
                        conferida
                          ? aceita
                            ? 'border-primary bg-primary-soft text-primary-ink'
                            : marcada
                            ? 'border-accent-coral bg-coral-soft text-accent-coral line-through'
                            : 'border-line bg-white text-muted'
                          : marcada
                          ? 'border-ink bg-ink text-white'
                          : 'border-line bg-white text-ink hover:border-ink/30'
                      )}
                    >
                      {conferida && aceita && <Check size={14} strokeWidth={3} className="inline mr-1 -mt-0.5" />}
                      {op}
                    </button>
                  );
                })}
              </div>

              {guiado && !conferida && <p className="mt-4 text-sm text-ink-2 leading-relaxed"><strong>Dica:</strong> {cur.dica}</p>}

              {conferida && (
                <div className={cn('mt-4 rounded-[1.1rem] p-4 border', certo ? 'bg-primary-soft border-primary/20' : 'bg-coral-soft border-accent-coral/25')}>
                  <p className={cn('font-bold', certo ? 'text-primary-ink' : 'text-accent-coral')}>
                    {certo ? 'Certo!' : `Resposta: ${cur.exata ? (caso.gabarito[cur.id] ?? []).join(' + ') : (caso.gabarito[cur.id] ?? [])[0]}`}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">{explicacaoDaEtapa(caso, cur.id)}</p>
                  {!guiado && <p className="mt-1 text-sm text-ink-2">Os balões no traçado mostram onde olhar.</p>}
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {etapa > 0 && (
                  <button type="button" onClick={() => ir(etapa - 1)} className="btn btn-ghost">
                    <ArrowLeft size={16} />
                    Voltar
                  </button>
                )}
                {!conferida ? (
                  <button
                    type="button"
                    disabled={!minha.length}
                    onClick={() => setVerif({ ...verif, [cur.id]: true })}
                    className="btn btn-primary disabled:opacity-40"
                  >
                    Conferir resposta
                  </button>
                ) : (
                  <button type="button" onClick={() => ir(etapa + 1)} className="btn btn-primary">
                    {etapa === N_ETAPAS - 1 ? 'Escrever o laudo' : 'Próxima etapa'}
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </section>
          ) : (
            <div className="grid lg:grid-cols-12 gap-4 items-start">
              <section className="lg:col-span-7 rounded-[1.5rem] bg-white border border-line p-5 sm:p-6">
                <p className="text-xs font-bold tracking-wider text-primary-ink">ETAPA {TOTAL} DE {TOTAL} · LAUDO</p>
                <label htmlFor="caso-laudo" className="block mt-2 font-heading text-2xl font-extrabold">Escreva o seu laudo</label>
                <p className="mt-1 text-sm text-ink-2">Descreva os achados na ordem da análise e termine com a conclusão.</p>
                <textarea
                  id="caso-laudo"
                  value={laudo}
                  onChange={(e) => setLaudo(e.target.value)}
                  readOnly={entregue}
                  rows={7}
                  className="mt-3 w-full rounded-[1.1rem] border border-line-2 bg-white px-4 py-3 leading-relaxed text-ink resize-y"
                />
                {!entregue && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={() => setLaudo(rascunho())} className="btn btn-ghost">
                      Montar rascunho com minhas respostas
                    </button>
                    <button type="button" onClick={entregar} disabled={!laudo.trim()} className="btn btn-primary disabled:opacity-40">
                      Entregar e ver o laudo verdadeiro
                    </button>
                  </div>
                )}
                {entregue && (
                  <div className="mt-5 rounded-[1.25rem] bg-primary-soft border border-primary/20 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-primary-ink">Laudo verdadeiro</p>
                      <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-primary-ink tabular-nums">
                        {acertos} de {N_ETAPAS} etapas certas
                      </span>
                    </div>
                    <p className="font-heading text-2xl font-extrabold text-ink">{caso.titulo}</p>
                    <p className="leading-relaxed text-ink">{caso.laudo}</p>
                    <p className="leading-relaxed text-ink"><strong>Conclusão:</strong> {caso.conclusao}</p>
                    <dl className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1 text-center">
                      {[
                        ['FC', `${caso.medidas.fc}${caso.medidas.fa ? ` (A ${caso.medidas.fa})` : ''}`],
                        ['PR', caso.medidas.pr ? `${caso.medidas.pr} ms` : '—'],
                        ['QRS', `${caso.medidas.qrs} ms`],
                        ['QTc', `${caso.medidas.qtc} ms`],
                        ['Eixo', `${caso.medidas.eixo > 0 ? '+' : ''}${caso.medidas.eixo}°`],
                        ['PTB-XL', `#${caso.ptbxl}`],
                      ].map(([k, v]) => (
                        <div key={k} className="rounded-xl bg-white px-2 py-2">
                          <dt className="text-[11px] font-bold text-muted">{k}</dt>
                          <dd className="text-sm font-semibold tabular-nums">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button type="button" onClick={() => setCaso(null)} className="btn btn-primary">
                        Outro caso
                        <ArrowRight size={16} />
                      </button>
                      <button type="button" onClick={() => abrir(caso)} className="btn btn-ghost">
                        <RotateCcw size={15} />
                        Refazer este caso
                      </button>
                    </div>
                  </div>
                )}
              </section>
              <aside className="lg:col-span-5 rounded-[1.5rem] bg-white border border-line p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Suas respostas</p>
                <ul className="mt-2 divide-y divide-line">
                  {ETAPAS.map((e) => {
                    const r = resp[e.id];
                    const ok = acertou(caso, e.id, r);
                    const mostrar = entregue || verif[e.id];
                    return (
                      <li key={e.id} className="py-2.5 text-sm">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-muted">
                          {mostrar && (ok ? <Check size={13} strokeWidth={3} className="text-primary" /> : <X size={13} strokeWidth={3} className="text-accent-coral" />)}
                          {e.label}
                        </p>
                        <p className={cn(mostrar && !ok && 'line-through text-muted')}>{r?.join(', ') ?? 'sem resposta'}</p>
                        {entregue && !ok && <p className="text-primary-ink font-semibold">{(caso.gabarito[e.id] ?? []).join(e.exata ? ' + ' : ' ou ')}</p>}
                        {entregue && !ok && <p className="mt-0.5 text-ink-2 leading-relaxed">{explicacaoDaEtapa(caso, e.id)}</p>}
                      </li>
                    );
                  })}
                </ul>
              </aside>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EcgCasos;
