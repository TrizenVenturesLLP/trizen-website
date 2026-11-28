import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./animated-beam.css";

const prand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const lerp = (min: number, max: number, value: number) =>
  min + (max - min) * value;

const LANES = 64;

function Beam({ index }: { index: number }) {
  const fast = prand(index + 91) < 0.3;
  const duration = fast
    ? lerp(1.2, 3.2, prand(index))
    : lerp(6, 14, prand(index));
  const delay = lerp(0, 9, prand(index + 13));
  const length = Math.round(lerp(24, 84, prand(index + 29)));
  const width = Math.round(lerp(2, 5, prand(index + 53)));
  const opacity = fast
    ? lerp(0.8, 1, prand(index + 71))
    : lerp(0.35, 0.72, prand(index + 71));

  return (
    <div
      className="ab-beam h-full"
      style={
        {
          "--duration": `${duration.toFixed(2)}s`,
          "--delay": `${delay.toFixed(2)}s`,
          "--length": `${length}px`,
          "--opacity": opacity.toFixed(2),
          width: `${width}px`,
          transform: "translateY(-20%)",
          animation:
            "ab-beam-fall var(--duration) var(--delay) ease-in-out infinite backwards",
        } as CSSProperties
      }
    >
      <div
        className="w-full"
        style={{
          height: "var(--length)",
          clipPath: "polygon(54% 0, 54% 0, 60% 100%, 40% 100%)",
        }}
      >
        <div className="h-full w-full bg-gradient-to-b from-slate-950/20 via-indigo-950/90 to-slate-950/70" />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-white">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(38% 58% at 72% 38%, rgba(99,102,241,0.12) 0%, rgba(129,140,248,0.055) 42%, rgba(255,255,255,0) 100%)",
        }}
        aria-hidden
      />
      {Array.from({ length: LANES }, (_, index) => (
        <div
          key={index}
          className="absolute top-0 h-full w-10 shrink-0"
          style={{ left: `calc(50% + ${(index - LANES / 2) * 40}px)` }}
        >
          <div className="relative h-full w-px rotate-12 bg-indigo-950/10">
            {prand(index + 7) < 0.3 && <Beam index={index + 1} />}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AnimatedBeam({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <Background />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
