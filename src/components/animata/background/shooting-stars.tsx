import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import "./shooting-stars.css";

type GradId = "white" | "blue" | "warm";
const ACCENTS: GradId[] = ["blue", "warm"];

interface Star {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  angle: number;
  len: number;
  width: number;
  duration: number;
  delay: number;
  grad: GradId;
}

interface Dot {
  id: number;
  x: number;
  y: number;
  r: number;
  o: number;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function makeStar(id: number, w: number, h: number, firstRun: boolean): Star {
  const angle = rand(15, 31);
  const rad = (angle * Math.PI) / 180;
  const len = rand(60, 200);
  const margin = len + 48;
  const diagonal = Math.hypot(w, h);
  const travel = diagonal + margin * 2 + rand(0, diagonal * 0.3);
  const fromTop = Math.random() < w / (w + h);
  const x = fromTop ? rand(-0.15 * w, 0.85 * w) : -margin - rand(0, 0.2 * w);
  const y = fromTop ? -margin - rand(0, 0.2 * h) : rand(-0.15 * h, 0.6 * h);

  return {
    id,
    x,
    y,
    dx: Math.cos(rad) * travel,
    dy: Math.sin(rad) * travel,
    angle,
    len,
    width: rand(1, 2.4),
    duration: rand(1.3, 3.6),
    delay: firstRun ? rand(0, 4) : rand(0, 1.8),
    grad:
      Math.random() < 0.82
        ? "white"
        : ACCENTS[Math.floor(Math.random() * ACCENTS.length)],
  };
}

const ShootingStars = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dims = useRef({ w: 0, h: 0 });
  const nextId = useRef(0);
  const [stars, setStars] = useState<Star[]>([]);
  const [dots, setDots] = useState<Dot[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const gradientPrefix = useId().replace(/:/g, "");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    let seeded = false;
    let seedFrame = 0;

    const seed = () => {
      if (seeded) return;
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;

      seeded = true;
      dims.current = { w: width, h: height };
      const dotCount = Math.min(
        90,
        Math.max(24, Math.round((width * height) / 14000))
      );
      setDots(
        Array.from({ length: dotCount }, (_, id) => ({
          id,
          x: rand(0, width),
          y: rand(0, height),
          r: rand(0.4, 1.3),
          o: rand(0.15, 0.7),
        }))
      );

      setStars(
        prefersReducedMotion
          ? []
          : Array.from(
              { length: Math.min(30, Math.max(12, Math.round(width / 95))) },
              () => makeStar(nextId.current++, width, height, true)
            )
      );
    };

    seedFrame = window.requestAnimationFrame(seed);
    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = element.getBoundingClientRect();
      dims.current = { w: width, h: height };
      if (!seeded && width && height) {
        window.cancelAnimationFrame(seedFrame);
        seedFrame = window.requestAnimationFrame(seed);
      }
    });
    resizeObserver.observe(element);

    return () => {
      window.cancelAnimationFrame(seedFrame);
      resizeObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  const recycle = useCallback((id: number) => {
    const { w, h } = dims.current;
    if (!w || !h) return;

    const replacement = makeStar(nextId.current++, w, h, false);
    setStars((current) =>
      current.map((star) => (star.id === id ? replacement : star))
    );
  }, []);

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <div
        ref={containerRef}
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, #302e67 0%, #25244f 58%, #171a2f 100%)",
        }}
      >
        <div
          className="absolute inset-x-0 top-1/4 h-3/4 opacity-40"
          style={{
            background:
              "radial-gradient(55% 50% at 50% 45%, rgba(76,82,180,0.4) 0%, rgba(20,22,60,0.22) 45%, rgba(5,5,15,0) 100%)",
          }}
        />

        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${gradientPrefix}-white`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <linearGradient id={`${gradientPrefix}-blue`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9ec1ff" stopOpacity="0" />
              <stop offset="100%" stopColor="#cfe0ff" stopOpacity="1" />
            </linearGradient>
            <linearGradient id={`${gradientPrefix}-warm`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffd9a8" stopOpacity="0" />
              <stop offset="100%" stopColor="#ffe9cf" stopOpacity="1" />
            </linearGradient>
            <radialGradient id={`${gradientPrefix}-glow`}>
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {dots.map((dot) => (
            <circle
              key={`dot-${dot.id}`}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill="#fff"
              style={
                {
                  "--o": dot.o,
                  opacity: dot.o,
                  animation: prefersReducedMotion
                    ? undefined
                    : `ss-twinkle ${4 + (dot.id % 5)}s ease-in-out ${dot.id % 7}s infinite`,
                } as CSSProperties
              }
            />
          ))}

          {stars.map((star) => (
            <g key={star.id} transform={`translate(${star.x} ${star.y})`}>
              <g
                onAnimationEnd={() => recycle(star.id)}
                style={
                  {
                    "--dx": `${star.dx}px`,
                    "--dy": `${star.dy}px`,
                    opacity: 0,
                    animation: `ss-shoot ${star.duration}s cubic-bezier(0.4, 0, 0.7, 1) ${star.delay}s forwards`,
                  } as CSSProperties
                }
              >
                <g transform={`rotate(${star.angle})`}>
                  <rect
                    x={-star.len}
                    y={-star.width / 2}
                    width={star.len}
                    height={star.width}
                    rx={star.width / 2}
                    fill={`url(#${gradientPrefix}-${star.grad})`}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={Math.max(5, star.width * 3.5)}
                    fill={`url(#${gradientPrefix}-glow)`}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={Math.max(1.4, star.width * 1.05)}
                    fill="#ffffff"
                  />
                </g>
              </g>
            </g>
          ))}
        </svg>
      </div>

      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};

export default ShootingStars;
