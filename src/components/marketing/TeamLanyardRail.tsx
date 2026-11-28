import { useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Linkedin, Mail } from "lucide-react";
import QRCode from "qrcode";
import { siteConfig } from "@/content/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export interface TeamLanyardMember {
  id: string;
  name: string;
  role: string;
  href: string;
  initials: string;
  drop: number;
  tone: "indigo" | "blue" | "violet";
  photo?: string;
}

interface QrCodeMarkup {
  size: number;
  path: string;
}

const createQrCodeMarkup = (href: string): QrCodeMarkup => {
  const modules = QRCode.create(href, { errorCorrectionLevel: "M" }).modules;
  const cells: string[] = [];

  for (let row = 0; row < modules.size; row += 1) {
    for (let column = 0; column < modules.size; column += 1) {
      if (modules.get(row, column)) {
        cells.push(`M${column} ${row}h1v1h-1z`);
      }
    }
  }

  return { size: modules.size, path: cells.join("") };
};

interface TeamLanyardRailProps {
  members: TeamLanyardMember[];
}

const toneStyles = {
  indigo: {
    strap: "from-indigo-400 via-indigo-600 to-indigo-800",
    band: "from-indigo-500 via-indigo-600 to-blue-700",
  },
  blue: {
    strap: "from-blue-400 via-blue-600 to-indigo-800",
    band: "from-blue-500 via-indigo-600 to-indigo-800",
  },
  violet: {
    strap: "from-violet-400 via-indigo-600 to-blue-800",
    band: "from-violet-500 via-indigo-600 to-blue-700",
  },
} as const;

const TeamLanyardRail = ({ members }: TeamLanyardRailProps) => {
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const dropRefs = useRef(new Map<string, HTMLDivElement>());
  const lastPointer = useRef({ x: 0, time: 0, speed: 0, direction: 1 });
  const reducedMotion = usePrefersReducedMotion();
  const qrCodes = useMemo(
    () => members.map((member) => createQrCodeMarkup(member.href)),
    [members],
  );

  const recordPointerMotion = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const now = performance.now();
    const previous = lastPointer.current;
    const deltaX = event.clientX - previous.x;
    const deltaTime = now - previous.time;

    lastPointer.current = {
      x: event.clientX,
      time: now,
      speed: deltaTime > 0 ? Math.min(Math.abs(deltaX) / deltaTime, 2.5) : 0,
      direction: Math.abs(deltaX) > 0.1 ? Math.sign(deltaX) : previous.direction,
    };
  };

  const swingBadge = (
    id: string,
    index: number,
    event?: ReactPointerEvent<HTMLLIElement>,
  ) => {
    const drop = dropRefs.current.get(id);
    if (!drop || reducedMotion || event?.pointerType === "touch") return;

    const now = performance.now();
    const pointer = lastPointer.current;
    const recent = now - pointer.time < 100;
    const bounds = drop.getBoundingClientRect();
    const direction = recent
      ? pointer.direction
      : event && event.clientX < bounds.left + bounds.width / 2
        ? -1
        : 1;
    const strength = Math.min(3.2, 1.4 + (recent ? pointer.speed : 0) * 1.2);
    const duration = Math.max(850, 1200 - (recent ? pointer.speed : 0) * 100);
    const play = (
      element: HTMLElement,
      keyframes: Keyframe[],
      animationDuration = duration,
    ) => {
      element.getAnimations().forEach((animation) => animation.cancel());
      element.animate(keyframes, {
        duration: animationDuration,
        easing: "cubic-bezier(0.2, 0.62, 0.35, 1)",
      });
    };

    const strap = drop.querySelector<HTMLElement>(".team-lanyard-strap");
    const card = drop.querySelector<HTMLElement>(".team-lanyard-card");
    const hardware = drop.querySelectorAll<HTMLElement>(
      ".team-lanyard-hardware",
    );

    play(drop, [
      { transform: "rotate(0deg)" },
      { transform: `rotate(${direction * strength}deg)`, offset: 0.15 },
      { transform: `rotate(${-direction * strength * 0.68}deg)`, offset: 0.38 },
      { transform: `rotate(${direction * strength * 0.38}deg)`, offset: 0.59 },
      { transform: `rotate(${-direction * strength * 0.16}deg)`, offset: 0.78 },
      { transform: "rotate(0deg)" },
    ]);

    if (strap) {
      play(strap, [
        { transform: "scaleY(1)" },
        { transform: "scaleY(1.1)", offset: 0.15 },
        { transform: "scaleY(1.05)", offset: 0.38 },
        { transform: "scaleY(1.02)", offset: 0.66 },
        { transform: "scaleY(1)" },
      ]);
    }

    hardware.forEach((part) => {
      play(part, [
        { transform: "translateY(0)" },
        { transform: "translateY(4px)", offset: 0.15 },
        { transform: "translateY(2px)", offset: 0.38 },
        { transform: "translateY(0.5px)", offset: 0.66 },
        { transform: "translateY(0)" },
      ]);
    });

    if (card) {
      play(card, [
        { transform: "translateY(0) scale(1)" },
        { transform: "translateY(-7px) scale(1.025)", offset: 0.18 },
        { transform: "translateY(-3px) scale(1.01)", offset: 0.42 },
        { transform: "translateY(0) scale(1)" },
      ]);
    }

    [index - 1, index + 1].forEach((neighborIndex) => {
      const neighbor = members[neighborIndex];
      const neighborDrop = neighbor && dropRefs.current.get(neighbor.id);
      if (!neighborDrop) return;

      const nudge = neighborIndex < index ? -1 : 1;
      const neighborStrength = strength * 0.34;
      play(
        neighborDrop,
        [
          { transform: "translateX(0) rotate(0deg)" },
          {
            transform: `translateX(${nudge * 4}px) rotate(${nudge * neighborStrength}deg)`,
            offset: 0.28,
          },
          {
            transform: `translateX(${nudge * 1.5}px) rotate(${nudge * neighborStrength * 0.35}deg)`,
            offset: 0.58,
          },
          { transform: "translateX(0) rotate(0deg)" },
        ],
        duration * 0.82,
      );
    });
  };

  return (
    <div className="relative px-4 pb-7 pt-8 sm:px-6 md:px-8">
      <div
        className="pointer-events-none absolute inset-x-0 top-[50px] z-10 h-[5px] border-y border-white/40 shadow-[0_2px_8px_rgba(255,255,255,0.22)]"
        style={{
          background:
            "linear-gradient(180deg,#f8fafc 0%,#94a3b8 32%,#e2e8f0 55%,#475569 100%)",
        }}
        aria-hidden
      />

      <div
        className="relative z-10 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-color:rgba(129,140,248,.55)_transparent] [scrollbar-width:thin] md:overflow-visible"
        onPointerMove={recordPointerMotion}
      >
        <ul className="relative mx-auto flex w-max gap-4 px-2 md:grid md:w-full md:grid-cols-6 md:gap-3 md:px-0">
          {members.map((member, index) => {
            const isFlipped = flippedId === member.id;
            const tone = toneStyles[member.tone];
            const qrCode = qrCodes[index];

            return (
              <li
                key={member.id}
                className="team-lanyard-member relative w-[min(60vw,10rem)] shrink-0 md:w-auto"
                onPointerEnter={(event) => swingBadge(member.id, index, event)}
              >
                <span
                  className="absolute left-1/2 top-[18px] z-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-slate-300 bg-slate-800 shadow-[0_0_0_2px_rgba(255,255,255,0.12)]"
                  aria-hidden
                />
                <div
                  className="team-lanyard-drop relative mx-auto w-full"
                  ref={(node) => {
                    if (node) dropRefs.current.set(member.id, node);
                    else dropRefs.current.delete(member.id);
                  }}
                  style={{
                    paddingTop: `${member.drop + 78}px`,
                    transformOrigin: "50% 22px",
                  }}
                >
                  <span
                    className={`team-lanyard-strap absolute left-1/2 w-[13px] rounded-sm bg-gradient-to-b ${tone.strap}`}
                    style={{
                      top: "27px",
                      height: `${member.drop + 18}px`,
                      marginLeft: "-6.5px",
                    }}
                    aria-hidden
                  >
                    <span
                      className="absolute inset-0 opacity-40"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(135deg,rgba(255,255,255,.55) 0px,rgba(255,255,255,.55) 1px,transparent 1px,transparent 5px)",
                      }}
                    />
                  </span>
                  <span
                    className="team-lanyard-hardware absolute left-1/2 z-20 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-slate-500 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_2px_3px_rgba(0,0,0,0.5)]"
                    style={{
                      top: `${member.drop + 39}px`,
                      marginLeft: "-9px",
                      background:
                        "linear-gradient(135deg,#f8fafc 0%,#64748b 38%,#e2e8f0 62%,#475569 100%)",
                    }}
                    aria-hidden
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-700/80" />
                  </span>
                  <span
                    className="team-lanyard-hardware absolute left-1/2 z-20 h-[14px] w-8 rounded-b-sm border border-slate-700 shadow-sm"
                    style={{
                      top: `${member.drop + 55}px`,
                      marginLeft: "-16px",
                      background:
                        "linear-gradient(180deg,#cbd5e1 0%,#64748b 45%,#e2e8f0 100%)",
                    }}
                    aria-hidden
                  />

                  <button
                    type="button"
                    className="team-lanyard-card group relative z-10 h-[250px] w-full rounded-[12px] text-left outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4 focus-visible:ring-offset-white"
                    style={{ perspective: "900px" }}
                    aria-label={
                      isFlipped
                        ? `Show ${member.name}'s ID card front`
                        : `Flip ${member.name}'s ID card`
                    }
                    aria-pressed={isFlipped}
                    onClick={() =>
                      setFlippedId(isFlipped ? null : member.id)
                    }
                    onFocus={() => swingBadge(member.id, index)}
                  >
                    <div
                      className={`absolute inset-0 block transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${
                        isFlipped ? "[transform:rotateY(180deg)]" : ""
                      }`}
                    >
                    <span
                      aria-hidden={isFlipped}
                      className="absolute inset-0 flex flex-col items-center overflow-hidden rounded-[12px] border border-white/15 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-center shadow-[0_12px_26px_-10px_rgba(0,0,0,0.8)] [backface-visibility:hidden]"
                    >
                      <span
                        className={`relative flex h-10 w-full items-center justify-center bg-gradient-to-r ${tone.band}`}
                      >
                        <span
                          className="pointer-events-none absolute inset-0 opacity-30"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(135deg,rgba(255,255,255,.48) 0 1px,transparent 1px 5px)",
                          }}
                        />
                        <span className="relative text-[8px] font-bold tracking-[0.18em] text-white">
                          TRIZEN · TECHNOLOGIES
                        </span>
                        <span className="absolute inset-x-0 bottom-0 h-px bg-white/50" />
                      </span>
                      <span className="relative -mt-6 flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] border-slate-200 bg-gradient-to-br from-indigo-400 to-blue-700 text-[15px] font-semibold tracking-wide text-white shadow-[0_3px_9px_rgba(0,0,0,0.5)]">
                        {member.photo ? (
                          <img
                            src={member.photo}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          member.initials
                        )}
                      </span>
                      <span className="mt-2 line-clamp-2 min-h-[26px] px-2 text-[10px] font-semibold leading-[13px] text-white">
                        {member.name}
                      </span>
                      <span className="mt-1 px-2 text-[8px] uppercase tracking-[0.08em] leading-tight text-slate-300">
                        {member.role}
                      </span>
                      <span className="mt-1 font-mono text-[6px] uppercase tracking-[0.18em] text-slate-500">
                        TRIZEN TECHNOLOGIES
                      </span>
                      <span className="mt-auto flex w-full flex-col items-center px-4 pb-3">
                        <span
                          className="h-6 w-full opacity-90"
                          style={{
                            background:
                              "repeating-linear-gradient(90deg,#f8fafc 0 1px,transparent 1px 3px,#f8fafc 3px 5px,transparent 5px 7px,#f8fafc 7px 8px,transparent 8px 11px)",
                          }}
                          aria-hidden
                        />
                        <span className="mt-1 font-mono text-[6px] uppercase tracking-[0.2em] text-slate-400">
                          TEAM · {String(index + 1).padStart(2, "0")} /{" "}
                          {String(members.length).padStart(2, "0")}
                        </span>
                      </span>
                    </span>
                    <div
                      aria-hidden={!isFlipped}
                      className="absolute inset-0 flex flex-col overflow-hidden rounded-[12px] border border-white/15 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-white shadow-[0_12px_26px_-10px_rgba(0,0,0,0.8)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    >
                      <span
                        className={`relative flex h-9 w-full shrink-0 items-center justify-center bg-gradient-to-r ${tone.band}`}
                      >
                        <span
                          className="pointer-events-none absolute inset-0 opacity-35"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(135deg,rgba(255,255,255,.48) 0 1px,transparent 1px 5px)",
                          }}
                        />
                        <span className="relative font-mono text-[7px] font-bold uppercase tracking-[0.2em] text-white">
                          TRIZEN · TEAM PROFILE
                        </span>
                      </span>
                      <div className="flex min-h-0 flex-1 flex-col p-3 text-left">
                        <span className="font-mono text-[6px] uppercase tracking-[0.16em] text-indigo-300">
                          Member profile
                        </span>
                        <span className="mt-1 line-clamp-2 text-[10px] font-semibold leading-[13px] text-white">
                          {member.name}
                        </span>
                        <span className="mt-1 text-[8px] leading-tight text-slate-300">
                          {member.role} · Trizen Technologies
                        </span>
                        <p className="mt-2 text-[8px] leading-[11px] text-slate-400">
                          A member of the Trizen Technologies team.
                        </p>
                        <span className="mt-2 flex gap-1.5">
                          <span className="rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-slate-300">
                            Team
                          </span>
                          <span className="rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-slate-300">
                            Trizen
                          </span>
                        </span>
                        <span className="mt-auto flex w-full items-end justify-between gap-1 pt-2">
                          <span className="flex min-w-0 flex-col gap-1.5 text-[7px] text-slate-300">
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-2.5 w-2.5 shrink-0 text-indigo-300" aria-hidden />
                              Email
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Linkedin className="h-2.5 w-2.5 shrink-0 text-indigo-300" aria-hidden />
                              LinkedIn
                            </span>
                          </span>
                          <span className="flex shrink-0 flex-col items-center gap-1">
                            <svg
                              className="h-[54px] w-[54px] rounded-sm bg-white p-1"
                              viewBox={`-2 -2 ${qrCode.size + 4} ${qrCode.size + 4}`}
                              role="img"
                              aria-label={`QR code for ${member.name}'s LinkedIn profile`}
                              shapeRendering="crispEdges"
                            >
                              <rect
                                x="-2"
                                y="-2"
                                width={qrCode.size + 4}
                                height={qrCode.size + 4}
                                fill="#ffffff"
                              />
                              <path d={qrCode.path} fill="#111114" />
                            </svg>
                            <span className="font-mono text-[5px] uppercase tracking-[0.1em] text-slate-400">
                              Scan profile
                            </span>
                          </span>
                        </span>
                      </div>
                    </div>
                    </div>
                  </button>
                </div>
                <div className="mt-2 flex w-full items-center justify-center gap-3">
                  <a
                    href={member.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[9px] font-medium text-indigo-700 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                  >
                    <Linkedin className="h-3 w-3" aria-hidden />
                    Profile
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-1 text-[9px] font-medium text-indigo-700 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                  >
                    <Mail className="h-3 w-3" aria-hidden />
                    Email
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="relative z-10 mt-4 text-center text-xs text-zinc-500 md:hidden">
        Swipe to meet the team
      </p>
    </div>
  );
};

export default TeamLanyardRail;
