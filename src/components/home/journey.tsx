"use client";

import { useRef, useState } from "react";
import { CardArrowPill } from "@/components/ui/card-arrow-pill";
import { Reveal, RevealStagger } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";
import { processSteps, type ProcessStepShape } from "@/data/process-steps";
import { useElementScrollProgress } from "@/lib/hooks";
import { Link } from "@/lib/router";

/** Ponto `[x, y]` no sistema de coordenadas do SVG da curva. */
export type CurvePoint = [x: number, y: number];

export const growthCurveViewWidth = 1920;

export const growthCurveViewHeight = 600;

export const growthCurveBaselineY = 470;

// Pontos da curva de Bézier cúbica. Nas strings de path eles são interpolados direto
// (`${ponto}` vira "x,y", pelo `toString` do array).
export const growthCurveStart: CurvePoint = [300, growthCurveBaselineY];

export const growthCurveControl1: CurvePoint = [980, 462];

export const growthCurveControl2: CurvePoint = [1480, 330];

export const growthCurveEnd: CurvePoint = [1960, -40];

/** Ponto da curva no parâmetro `t` (0 a 1). */
export function growthCurvePointAt(t: number): CurvePoint {
  const u = 1 - t;
  const startWeight = u * u * u;
  const control1Weight = 3 * u * u * t;
  const control2Weight = 3 * u * t * t;
  const endWeight = t * t * t;
  return [
    startWeight * growthCurveStart[0] +
      control1Weight * growthCurveControl1[0] +
      control2Weight * growthCurveControl2[0] +
      endWeight * growthCurveEnd[0],
    startWeight * growthCurveStart[1] +
      control1Weight * growthCurveControl1[1] +
      control2Weight * growthCurveControl2[1] +
      endWeight * growthCurveEnd[1],
  ];
}

/** Altura da curva e parâmetro `t` correspondentes a uma coordenada `x`. */
export type GrowthCurveSample = {
  y: number;
  t: number;
};

/** Encontra, por busca binária (30 iterações), o ponto da curva na coordenada `x`. */
export function growthCurveSampleAtX(x: number): GrowthCurveSample {
  let low = 0;
  let high = 1;
  for (let iteration = 0; iteration < 30; iteration++) {
    const middle = (low + high) / 2;
    if (growthCurvePointAt(middle)[0] < x) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return {
    y: growthCurvePointAt(low)[1],
    t: low,
  };
}

/** Coordenadas `x` das linhas verticais tracejadas (e dos pontos sobre a curva). */
export const growthCurveGridXs = [462, 792, 1122, 1452];

export type GrowthCurveDot = GrowthCurveSample & {
  x: number;
  /** Último ponto, maior e em destaque. */
  last: boolean;
};

export const growthCurveDots: GrowthCurveDot[] = growthCurveGridXs.map((x, index) => ({
  x,
  ...growthCurveSampleAtX(x),
  last: index === growthCurveGridXs.length - 1,
}));

/** Marco da jornada sobre a curva: rótulo, dica no hover e posição. */
export type GrowthCurveMilestone = GrowthCurveSample & {
  x: number;
  phase: string;
  text: string;
  tip: string;
};

export const growthCurveMilestones: GrowthCurveMilestone[] = [
  {
    x: 462,
    phase: "Diagnóstico",
    text: "“Não sei por onde começar”",
    tip: "Entendemos o negócio e o que precisa mudar.",
  },
  {
    x: 957,
    phase: "Projeto e construção",
    text: "“Sei o que quero, preciso tirar do papel”",
    tip: "Desenhamos, construímos e publicamos.",
  },
  {
    x: 1452,
    phase: "Crescimento",
    text: "“Quero continuar evoluindo”",
    tip: "Medimos, ajustamos e evoluímos junto.",
  },
].map((milestone) => ({
  ...milestone,
  ...growthCurveSampleAtX(milestone.x),
}));

export const growthCurveLabelY = 560;

/** Curva de crescimento da home: a linha é desenhada conforme a rolagem e os marcos aparecem em sequência. */
export function JourneyGrowthCurve() {
  const containerRef = useRef<HTMLDivElement>(null);
  const linePathRef = useRef<SVGPathElement>(null);
  const areaPathRef = useRef<SVGPathElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const inClass = (threshold: number) => (progress >= threshold ? "is-in" : "");

  useElementScrollProgress(
    containerRef,
    (scrollProgress) => {
      const drawnProgress = Math.min(1, scrollProgress * 1.2);
      // A linha e a área são atualizadas direto no DOM, a cada quadro de rolagem.
      if (linePathRef.current) {
        linePathRef.current.style.strokeDashoffset = String(1 - drawnProgress);
      }
      if (areaPathRef.current) {
        areaPathRef.current.style.opacity = String(drawnProgress);
      }
      // O estado (que revela os marcos) só muda quando o progresso anda o suficiente ou chega aos extremos.
      setProgress((current) =>
        Math.abs(current - drawnProgress) > 0.005 || drawnProgress === 1 || drawnProgress === 0
          ? drawnProgress
          : current,
      );
    },
    {
      start: 0.95,
      end: 0.55,
    },
  );

  const linePath = `M0 ${growthCurveBaselineY} L${growthCurveStart} C${growthCurveControl1} ${growthCurveControl2} ${growthCurveEnd}`;
  /** Progresso de rolagem em que um elemento no parâmetro `t` da curva aparece. */
  const revealProgressAt = (t: number) => Math.min(0.97, 0.12 + t * 0.95);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden">
      <style>{`
        .cv-pop{opacity:0;transform:scale(.2);transform-box:fill-box;transform-origin:center;transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1)}
        .cv-pop.is-in{opacity:1;transform:none}
        .cv-pop.is-in.hov{transform:scale(1.35)}
        .cv-stem{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s cubic-bezier(.16,1,.3,1),stroke .4s}
        .cv-stem.is-in{stroke-dashoffset:0}
        .cv-label{opacity:0;transform:translate(-50%,14px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform 1s cubic-bezier(.16,1,.3,1),box-shadow .5s,border-color .5s}
        .cv-label.is-in{opacity:1;transform:translate(-50%,0)}
        .cv-label.is-in.hov{transform:translate(-50%,-6px);border-color:rgba(29,29,244,.45);box-shadow:0 20px 40px -20px rgba(29,29,244,.45)}
        .cv-tip{opacity:0;transform:translate(-50%,calc(-100% + 8px));pointer-events:none;transition:opacity .4s,transform .6s cubic-bezier(.16,1,.3,1)}
        .cv-tip.show{opacity:1;transform:translate(-50%,-100%)}
      `}</style>
      <div className="relative">
        <svg
          viewBox={`0 0 ${growthCurveViewWidth} ${growthCurveViewHeight}`}
          className="block h-auto w-full min-w-[720px] -translate-x-[calc((100%-100vw)/2)] md:min-w-0 md:translate-x-0"
          aria-hidden
        >
          <defs>
            <linearGradient id="cv-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a64ff" stopOpacity=".32" />
              <stop offset=".75" stopColor="#5a64ff" stopOpacity=".04" />
              <stop offset="1" stopColor="#5a64ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cv-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#10101a" />
              <stop offset=".45" stopColor="#0b0b4a" />
              <stop offset="1" stopColor="#1d1df4" />
            </linearGradient>
          </defs>
          {growthCurveGridXs.map((x) => (
            <line x1={x} x2={x} y1={150} y2={480} stroke="#10101a" strokeOpacity=".16" strokeDasharray="4 7" key={x} />
          ))}
          <text x={300} y={452} textAnchor="middle" fontSize="15" fill="#8a857d">
            0
          </text>
          <path
            ref={areaPathRef}
            d={`M${growthCurveStart} C${growthCurveControl1} ${growthCurveControl2} ${growthCurveEnd} L${growthCurveViewWidth} 510 L${growthCurveStart[0]} 510 Z`}
            fill="url(#cv-area)"
            style={{
              opacity: 0,
              transition: "opacity .4s linear",
            }}
          />
          <path
            ref={linePathRef}
            d={linePath}
            fill="none"
            stroke="url(#cv-line)"
            strokeWidth={2.6}
            strokeLinecap="round"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: 1,
            }}
          />
          {growthCurveMilestones.map((milestone, index) => (
            <line
              className={`cv-stem ${inClass(revealProgressAt(milestone.t) + 0.03)}`}
              x1={milestone.x}
              x2={milestone.x}
              y1={milestone.y + 10}
              y2={558}
              pathLength={1}
              stroke={hoveredIndex === index ? "#1d1df4" : "#10101a"}
              strokeOpacity={hoveredIndex === index ? 0.9 : 0.25}
              strokeWidth={1.4}
              key={milestone.x}
            />
          ))}
          {growthCurveDots.map((dot) => {
            const milestoneIndex = growthCurveMilestones.findIndex((milestone) => milestone.x === dot.x);
            return (
              <g
                className={`cv-pop ${inClass(revealProgressAt(dot.t))} ${milestoneIndex >= 0 && hoveredIndex === milestoneIndex ? "hov" : ""}`}
                key={dot.x}
              >
                <circle
                  cx={dot.x}
                  cy={dot.y}
                  r={dot.last ? 19 : 15}
                  fill={dot.last ? "#1d1df4" : "#5a64ff"}
                  fillOpacity=".16"
                />
                <circle cx={dot.x} cy={dot.y} r={dot.last ? 10 : 8} fill={dot.last ? "#1d1df4" : "#10101a"} />
              </g>
            );
          })}
        </svg>
        {growthCurveMilestones.map((milestone, index) => (
          <div className="hidden md:block" key={milestone.x}>
            <div
              className={`cv-tip absolute z-10 w-max max-w-[260px] rounded-[12px] bg-ink px-4 py-3 text-left text-white shadow-xl ${hoveredIndex === index ? "show" : ""}`}
              style={{
                left: `${(milestone.x / growthCurveViewWidth) * 100}%`,
                top: `calc(${(milestone.y / growthCurveViewHeight) * 100}% - 22px)`,
              }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-glow">{milestone.phase}</p>
              <p className="mt-1 text-[14px] leading-snug text-white/85">{milestone.tip}</p>
            </div>
            <button
              type="button"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
              className={`cv-label ${inClass(revealProgressAt(milestone.t) + 0.06)} absolute z-10 w-max rounded-[10px] border border-ink/6 bg-white px-4 py-2.5 text-[15px] font-medium text-ink shadow-[0_8px_24px_-16px_rgba(7,7,48,.35)] lg:text-[16px] ${hoveredIndex === index ? "hov" : ""}`}
              style={{
                left: `${(milestone.x / growthCurveViewWidth) * 100}%`,
                top: `${(growthCurveLabelY / growthCurveViewHeight) * 100}%`,
              }}
            >
              {milestone.text}
            </button>
          </div>
        ))}
        {growthCurveMilestones.map((milestone, index) => (
          <span
            className="absolute z-[5] hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full md:block"
            style={{
              left: `${(milestone.x / growthCurveViewWidth) * 100}%`,
              top: `${(milestone.y / growthCurveViewHeight) * 100}%`,
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            key={`h${milestone.x}`}
          />
        ))}
      </div>
      <div className="h-6 md:h-16" />
      <div className="container-x grid gap-3 md:hidden">
        {growthCurveMilestones.map((milestone, index) => (
          <Reveal
            delay={index * 100}
            className={`w-[88%] rounded-[14px] bg-white px-5 py-4 shadow-[0_18px_40px_-24px_rgba(7,7,48,.4)] ${index % 2 ? "justify-self-end" : ""}`}
            key={milestone.x}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">{milestone.phase}</p>
            <p className="mt-1 text-[16px] font-medium leading-snug">{milestone.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export type JourneyStageIconProps = {
  kind: ProcessStepShape;
  /** Versão de 22px (dentro do círculo do card). */
  small?: boolean;
};

export function JourneyStageIcon({ kind, small = false }: JourneyStageIconProps) {
  const gradientFill = "url(#jg)";
  return (
    <svg viewBox="0 0 48 48" className={small ? "h-[22px] w-[22px]" : "h-12 w-12"} aria-hidden>
      <defs>
        <linearGradient id="jg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6a4dff" />
          <stop offset=".55" stopColor="#1d1df4" />
          <stop offset="1" stopColor="#0b0b4a" />
        </linearGradient>
      </defs>
      {kind === "star" && (
        <path
          d="M24 3c1.6 9.8 5.2 13.4 15 15-9.8 1.6-13.4 5.2-15 15-1.6-9.8-5.2-13.4-15-15 9.8-1.6 13.4-5.2 15-15Zm13 25c.8 4.9 2.6 6.7 7.5 7.5-4.9.8-6.7 2.6-7.5 7.5-.8-4.9-2.6-6.7-7.5-7.5 4.9-.8 6.7-2.6 7.5-7.5Z"
          fill={gradientFill}
        />
      )}
      {kind === "pencil" && (
        <g fill={gradientFill}>
          <rect x="17" y="2" width="14" height="30" rx="3" transform="rotate(35 24 24)" />
          <path d="M9.7 36.6 7 45l8.4-2.7c1.2-.4 1.6-1.9.7-2.8l-3.6-3.6c-.9-.9-2.4-.5-2.8.7Z" />
        </g>
      )}
      {kind === "hex" && (
        <g fill={gradientFill}>
          <path d="M24 3 42 13.5v21L24 45 6 34.5v-21L24 3Z" opacity=".35" />
          <path d="M24 12 34 18v12l-10 6-10-6V18l10-6Z" />
        </g>
      )}
      {kind === "waves" && (
        <g fill="none" stroke={gradientFill} strokeWidth="5" strokeLinecap="round">
          <path d="M4 16c5-5 9-5 14 0s9 5 14 0 9-5 12-2" />
          <path d="M4 26c5-5 9-5 14 0s9 5 14 0 9-5 12-2" opacity=".7" />
          <path d="M4 36c5-5 9-5 14 0s9 5 14 0 9-5 12-2" opacity=".4" />
        </g>
      )}
    </svg>
  );
}

export type JourneyStagesProps = {
  /** `id` do bloco (âncora). */
  id?: string;
};

/** Cards das quatro etapas da jornada, cada um levando à página correspondente. */
export function JourneyStages({ id }: JourneyStagesProps) {
  return (
    <div id={id} className="container-x pt-24 md:pt-32">
      <div className="mx-auto max-w-[820px] text-center">
        <RevealLines
          className="h2-display"
          lines={[
            "Te acompanhamos do começo ao crescimento.",
            <span className="text-ink-muted" key="subtitle">
              Você escolhe por onde começar.
            </span>,
          ]}
        />
      </div>
      <RevealStagger className="mt-14 grid gap-2 md:grid-cols-2 lg:grid-cols-4" itemClassName="h-full" step={110}>
        {processSteps.map((step) => (
          <Link
            to={step.to}
            className="sector-card group relative flex h-full min-h-[300px] flex-col rounded-[18px] bg-white p-7 md:min-h-[360px] md:p-8"
            key={step.n}
          >
            <span className="absolute right-7 top-6 text-[28px] font-semibold leading-none text-sand-3 transition-colors duration-700 group-hover:text-brand-light">
              {step.n}
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-violet via-brand to-brand-night shadow-[0_10px_24px_-10px_rgba(29,29,244,.7)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
              <span className="brightness-0 invert">
                <JourneyStageIcon kind={step.shape} small />
              </span>
            </span>
            <div className="mt-auto pt-12">
              <h3 className="sector-title text-[24px] font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 min-h-[72px] text-[15.5px] leading-relaxed text-ink-muted">{step.desc}</p>
            </div>
            <div className="mt-7">
              <CardArrowPill label="Saber mais" />
            </div>
          </Link>
        ))}
      </RevealStagger>
    </div>
  );
}
