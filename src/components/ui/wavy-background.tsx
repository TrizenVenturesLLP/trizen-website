"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const defaultColors = ["#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee"];

interface WavyBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
}

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  ...props
}: WavyBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSafari, setIsSafari] = useState(false);
  const waveColors = colors?.length ? colors : defaultColors;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const context = canvas?.getContext("2d");

    if (!canvas || !container || !context) {
      console.error("WavyBackground requires a canvas with 2D rendering support.");
      return;
    }

    let width = 0;
    let height = 0;
    let time = 0;
    let animationId = 0;
    let lastFrameTime = 0;
    let curvePoints: { x: number; y: number; normalX: number; normalY: number }[] =
      [];
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(1.25, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const curves = [
        [
          [-width * 0.08, height * 0.86],
          [width * 0.2, height * 0.96],
          [width * 0.45, height * 0.96],
          [width * 0.58, height * 0.74],
        ],
        [
          [width * 0.58, height * 0.74],
          [width * 0.72, height * 0.5],
          [width * 0.67, height * 0.2],
          [width * 0.84, height * 0.08],
        ],
        [
          [width * 0.84, height * 0.08],
          [width * 0.94, -height * 0.02],
          [width * 1.02, -height * 0.04],
          [width * 1.08, -height * 0.08],
        ],
      ];
      const pointsPerStrand = 84;

      curvePoints = Array.from({ length: pointsPerStrand + 1 }, (_, point) => {
        const progress = point / pointsPerStrand;
        const segmentProgress = progress * 3;
        const segment = Math.min(Math.floor(segmentProgress), 2);
        const t = Math.min(segmentProgress - segment, 1);
        const oneMinusT = 1 - t;
        const [p0, p1, p2, p3] = curves[segment];
        const x =
          oneMinusT ** 3 * p0[0] +
          3 * oneMinusT ** 2 * t * p1[0] +
          3 * oneMinusT * t ** 2 * p2[0] +
          t ** 3 * p3[0];
        const y =
          oneMinusT ** 3 * p0[1] +
          3 * oneMinusT ** 2 * t * p1[1] +
          3 * oneMinusT * t ** 2 * p2[1] +
          t ** 3 * p3[1];
        const dx =
          3 * oneMinusT ** 2 * (p1[0] - p0[0]) +
          6 * oneMinusT * t * (p2[0] - p1[0]) +
          3 * t ** 2 * (p3[0] - p2[0]);
        const dy =
          3 * oneMinusT ** 2 * (p1[1] - p0[1]) +
          6 * oneMinusT * t * (p2[1] - p1[1]) +
          3 * t ** 2 * (p3[1] - p2[1]);
        const tangentLength = Math.hypot(dx, dy) || 1;

        return {
          x,
          y,
          normalX: -dy / tangentLength,
          normalY: dx / tangentLength,
        };
      });
    };

    const drawStrand = (
      offset: number,
      phase: number,
      amplitude: number
    ) => {
      context.beginPath();
      for (let point = 0; point < curvePoints.length; point++) {
        const progress = point / (curvePoints.length - 1);
        const curve = curvePoints[point];
        const displacement =
          offset +
          Math.sin(progress * 15 - time * 2.8 + phase) * amplitude;
        const x = curve.x + curve.normalX * displacement;
        const y = curve.y + curve.normalY * displacement;

        if (point === 0) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }
      context.stroke();
    };

    const drawWaves = () => {
      const waveCount = 25;
      const strandSpacing = Math.max(5.2, (waveWidth ?? 2) * 2.1);
      const waveAmplitude = Math.min(height * 0.03, 24);

      context.save();
      context.lineCap = "round";
      context.lineJoin = "round";
      context.shadowColor = "rgba(99, 102, 241, 0.62)";
      context.shadowBlur = Math.min(blur || 18, 20);
      context.globalAlpha = waveOpacity * 0.8;
      context.strokeStyle = waveColors[0];
      context.lineWidth = Math.max((waveWidth ?? 2) * 2.5, 5);
      drawStrand(0, 0, waveAmplitude * 0.35);

      context.shadowBlur = 0;
      for (let wave = 0; wave < waveCount; wave++) {
        const offset = (wave - (waveCount - 1) / 2) * strandSpacing;
        const centerWeight = 1 - Math.abs(wave - (waveCount - 1) / 2) / ((waveCount - 1) / 2);
        const strandColor =
          waveColors.length === 1
            ? [waveColors[0], "#7c3aed", "#8b5cf6", "#6366f1"][wave % 4]
            : waveColors[wave % waveColors.length];
        const travelingLight = 0.5 + 0.5 * Math.sin(time * 1.6 - wave * 0.32);

        context.globalAlpha =
          waveOpacity * (0.5 + centerWeight * 0.45 + travelingLight * 0.22);
        context.strokeStyle = strandColor;
        context.lineWidth = Math.max((waveWidth ?? 2) * 0.55, 0.8);
        drawStrand(offset, wave * 0.22, waveAmplitude);
      }

      context.restore();
    };

    const render = (timestamp: number) => {
      if (lastFrameTime && timestamp - lastFrameTime < 1000 / 50) {
        animationId = window.requestAnimationFrame(render);
        return;
      }
      const elapsed = lastFrameTime ? Math.min(timestamp - lastFrameTime, 40) : 16;
      lastFrameTime = timestamp;

      if (!motionPreference.matches) {
        time += (elapsed / 16) * (speed === "slow" ? 0.008 : 0.016);
      }
      context.clearRect(0, 0, width, height);
      drawWaves();
      if (!motionPreference.matches) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    const startAnimation = () => {
      window.cancelAnimationFrame(animationId);
      lastFrameTime = 0;
      render(performance.now());
    };

    resize();
    startAnimation();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (motionPreference.matches) {
        startAnimation();
      }
    });
    resizeObserver.observe(container);

    const handleMotionPreferenceChange = () => {
      startAnimation();
    };
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
    };
  }, [backgroundFill, blur, speed, waveColors, waveOpacity, waveWidth]);

  useEffect(() => {
    setIsSafari(
      navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome")
    );
  }, []);

  return (
    <div
      className={cn(
        "h-screen flex flex-col items-center justify-center",
        containerClassName
      )}
      style={{ backgroundColor: backgroundFill ?? "black" }}
    >
      <canvas
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full"
        ref={canvasRef}
        style={isSafari ? { filter: `blur(${blur}px)` } : undefined}
      />
      <div className={cn("relative z-10", className)} {...props}>
        {children}
      </div>
    </div>
  );
};
