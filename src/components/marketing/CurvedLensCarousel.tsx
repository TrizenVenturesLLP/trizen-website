import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import "./CurvedLensCarousel.css";

export interface LensSlide {
  title: string;
  image: string;
  alt?: string;
}

interface CurvedLensCarouselProps {
  slides: LensSlide[];
  wheelTargetRef?: RefObject<HTMLElement>;
  onSelect?: (index: number) => void;
}

const VERTEX_SHADER = `
attribute vec2 aPos;
uniform vec2 uRes;
uniform vec2 uSize;
uniform float uX;
uniform float uY;
uniform float uBend;
uniform float uVel;
uniform float uIntro;
uniform float uLift;
varying vec2 vUv;
varying float vX;
void main() {
  vec2 p = vec2(
    uX + (aPos.x - 0.5) * uSize.x,
    uY + (aPos.y - 0.5) * uSize.y
  );
  p.y -= (1.0 - uIntro) * uSize.y * 0.9;
  vec2 n = p / (uRes * 0.5);
  float x = clamp(n.x, -1.4, 1.4);
  n.y *= 1.0 + uBend * x * x;
  n.y += uVel * 0.05 * sin(aPos.x * 3.14159) * (aPos.y - 0.5);
  n.x *= 1.0 - 0.06 * uBend * x * x;
  n.y += uLift;
  vUv = aPos;
  vX = x;
  gl_Position = vec4(n, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uSize;
uniform float uAspect;
uniform float uVel;
uniform float uIntro;
uniform float uShift;
uniform float uReady;
varying vec2 vUv;
varying float vX;
float box(vec2 q, vec2 b, float r) {
  vec2 d = abs(q) - b + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}
void main() {
  float cardAspect = uSize.x / uSize.y;
  vec2 uv = vUv - 0.5;
  if (uAspect > cardAspect) uv.x *= cardAspect / uAspect;
  else uv.y *= uAspect / cardAspect;
  uv += 0.5;
  uv.x += uShift;
  float ca = (0.0012 + 0.0045 * vX * vX) * (1.0 + abs(uVel) * 1.2);
  vec3 c = vec3(
    texture2D(uTex, uv + vec2(ca, 0.0)).r,
    texture2D(uTex, uv).g,
    texture2D(uTex, uv - vec2(ca, 0.0)).b
  );
  c = mix(vec3(0.11, 0.11, 0.12), c, uReady);
  c *= 1.0 - 0.42 * min(1.0, vX * vX);
  float d = box((vUv - 0.5) * uSize, uSize * 0.5, 0.0);
  c += smoothstep(-5.0, 0.0, d) * 0.1;
  c += 0.07 * smoothstep(0.55, 1.0, vUv.y) * (1.0 - abs(vX));
  float alpha = (1.0 - smoothstep(-0.75, 0.75, d)) * uIntro;
  gl_FragColor = vec4(c * alpha, alpha);
}`;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const springStep = (
  position: number,
  velocity: number,
  target: number,
  dt: number,
  omega = 11
): [number, number] => {
  const acceleration = (target - position) * omega * omega - velocity * 2 * omega;
  const nextVelocity = velocity + acceleration * dt;
  return [position + nextVelocity * dt, nextVelocity];
};

const restFor = (position: number, velocity: number, max: number) =>
  Math.round(position + clamp(velocity * 0.18, -max, max));

const cardSize = (
  width: number,
  height: number,
  slideCount: number,
  twoRows: boolean
): [number, number] => {
  const isMobile = width < 768;
  if (!isMobile && !twoRows) {
    const fitWidth =
      slideCount <= 3
        ? (width * 0.98) / (slideCount + 0.14 * Math.max(0, slideCount - 1))
        : width * 0.48;
    const cardWidth = Math.min(fitWidth, height * 0.94);
    const cardHeight = cardWidth * 0.56;
    return [Math.round(cardWidth), Math.round(cardHeight)];
  }
  const cardWidth = Math.min(width * (isMobile ? 0.47 : 0.3), height * 0.52);
  const cardHeight = isMobile ? height * 0.4 : cardWidth * 0.56;
  return [Math.round(cardWidth), Math.round(cardHeight)];
};

const createShader = (
  gl: WebGLRenderingContext,
  type: number,
  source: string
) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("Our Work carousel shader failed to compile:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const createGrid = (columns: number, rows: number) => {
  const vertices: number[] = [];
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      const x0 = x / columns;
      const x1 = (x + 1) / columns;
      const y0 = y / rows;
      const y1 = (y + 1) / rows;
      vertices.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
    }
  }
  return new Float32Array(vertices);
};

const CurvedLensCarousel = ({
  slides,
  wheelTargetRef,
  onSelect,
}: CurvedLensCarouselProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const onSelectRef = useRef(onSelect);
  const moveRef = useRef<(direction: number) => void>(() => {});
  const [index, setIndex] = useState(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [shown, setShown] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateMobile = () => setIsMobile(mediaQuery.matches);
    updateMobile();
    mediaQuery.addEventListener("change", updateMobile);
    return () => mediaQuery.removeEventListener("change", updateMobile);
  }, []);

  const pairCount = isMobile
    ? Math.ceil(slides.length / 2)
    : slides.length <= 10
      ? slides.length
      : Math.ceil(slides.length / 2);
  const twoRowsDesktop = !isMobile && slides.length > 10;

  onSelectRef.current = onSelect;

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || slides.length === 0) return undefined;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      antialias: true,
      alpha: true,
    });
    if (!gl) {
      setWebglUnavailable(true);
      setShown(true);
      return undefined;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setWebglUnavailable(true);
      setShown(true);
      return undefined;
    }
    setWebglUnavailable(false);
    setIndex(0);

    const program = gl.createProgram();
    if (!program) {
      console.error("Our Work carousel could not create a WebGL program.");
      setWebglUnavailable(true);
      setShown(true);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return undefined;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Our Work carousel program failed to link:", gl.getProgramInfoLog(program));
      setWebglUnavailable(true);
      setShown(true);
      gl.deleteProgram(program);
      return undefined;
    }

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    const mesh = createGrid(36, 12);
    const buffer = gl.createBuffer();
    if (!buffer) {
      console.error("Our Work carousel could not create a WebGL buffer.");
      setWebglUnavailable(true);
      setShown(true);
      gl.deleteProgram(program);
      return undefined;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
    const positionLocation = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      resolution: gl.getUniformLocation(program, "uRes"),
      size: gl.getUniformLocation(program, "uSize"),
      x: gl.getUniformLocation(program, "uX"),
      y: gl.getUniformLocation(program, "uY"),
      bend: gl.getUniformLocation(program, "uBend"),
      velocity: gl.getUniformLocation(program, "uVel"),
      intro: gl.getUniformLocation(program, "uIntro"),
      texture: gl.getUniformLocation(program, "uTex"),
      aspect: gl.getUniformLocation(program, "uAspect"),
      shift: gl.getUniformLocation(program, "uShift"),
      ready: gl.getUniformLocation(program, "uReady"),
      lift: gl.getUniformLocation(program, "uLift"),
    };

    let disposed = false;
    const textures = slides.map((slide) => {
      const texture = gl.createTexture();
      if (!texture) {
        console.error(`Our Work carousel could not create a texture for "${slide.title}".`);
        return { texture: null, aspect: 16 / 9, ready: false };
      }

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([28, 28, 30, 255])
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      const entry = { texture, aspect: 16 / 9, ready: false };
      const image = new Image();
      image.decoding = "async";
      if (!slide.image.startsWith("data:")) image.crossOrigin = "anonymous";
      image.onload = () => {
        if (disposed) return;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        entry.aspect = image.naturalWidth / Math.max(image.naturalHeight, 1);
        entry.ready = true;
        kick();
      };
      image.onerror = () => {
        if (!disposed) console.error(`Our Work carousel image failed to load: ${slide.image}`);
      };
      image.src = slide.image;
      return entry;
    });

    gl.uniform1i(uniforms.texture, 0);

    let width = 1;
    let height = 1;
    let cardWidth = 1;
    let cardHeight = 1;
    let gap = 1;
    let position = 0;
    let velocity = 0;
    let target = 0;
    let intro = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0;
    let introStartedAt = -1;
    let raf = 0;
    let lastFrame = 0;
    let wheelAt = 0;
    let currentIndex = 0;
    let visible = false;
    let dragging = false;
    let pointerInteraction = false;
    let dragStartX = 0;
    let dragStartPosition = 0;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let flickVelocity = 0;
    let pointerId = -1;
    let hoverPaused = false;
    let focusPaused = false;
    let autoplayTimer = 0;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = (nextWidth: number, nextHeight: number) => {
      width = Math.max(1, nextWidth);
      height = Math.max(1, nextHeight);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      [cardWidth, cardHeight] = cardSize(
        width,
        height,
        slides.length,
        twoRowsDesktop
      );
      gap = cardWidth * (width < 768 ? 0.04 : 0.14);
      root.style.setProperty("--clc-card-width", `${cardWidth}px`);
      gl.viewport(0, 0, canvas.width, canvas.height);
      kick();
    };

    const getLayout = () => {
      const singleRow = width < 768;
      const desktopSingleRow = !singleRow && slides.length <= 10;
      return {
        singleRow,
        desktopSingleRow,
        rowOffset: singleRow || desktopSingleRow ? 0 : cardHeight * 0.68 + 12,
        columnOffset: singleRow ? (cardWidth + gap) * 0.5 : 0,
        step: singleRow
          ? cardWidth * 2 + gap * 2
          : desktopSingleRow
            ? cardWidth + gap * 0.35
            : cardWidth + gap,
        firstCardX: singleRow
          ? 0
          : desktopSingleRow
            ? slides.length <= 3
              ? (-((slides.length - 1) * (cardWidth + gap * 0.35))) / 2
              : 0
            : -width * 0.5 + cardWidth * 0.5 + 24,
      };
    };

    const draw = () => {
      const bend = 0.28;
      const { singleRow, desktopSingleRow, rowOffset, columnOffset, step, firstCardX } =
        getLayout();
      const lift = width < 768 ? 0.2 : 0.1;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.resolution, width, height);
      gl.uniform2f(uniforms.size, cardWidth, cardHeight);
      gl.uniform1f(uniforms.bend, bend);
      gl.uniform1f(
        uniforms.velocity,
        reducedMotion.matches ? 0 : clamp(velocity * 0.12, -1, 1)
      );
      gl.uniform1f(uniforms.lift, lift);
      gl.activeTexture(gl.TEXTURE0);

      const drawOrder = Array.from({ length: pairCount }, (_, pairIndex) => pairIndex)
        .sort(
          (a, b) => Math.abs(b - position) - Math.abs(a - position)
        );
      for (const pairIndex of drawOrder) {
        const pairDistance = pairIndex - position;
        const groupX = firstCardX + pairDistance * step;
        if (Math.abs(groupX) > width * 0.5 + step * 1.5) {
          const visibleRows = desktopSingleRow ? 1 : 2;
          for (let row = 0; row < visibleRows; row += 1) {
            const slideIndex = desktopSingleRow ? pairIndex : pairIndex * 2 + row;
            const label = labelRefs.current[slideIndex];
            if (label) label.style.visibility = "hidden";
          }
          continue;
        }
        const introForSlide = Math.max(
          0,
          Math.min(1, (intro - Math.abs(pairDistance) * 0.12) / 0.6)
        );
        const easedIntro = 1 - Math.pow(1 - introForSlide, 3);
        const visibleRows = desktopSingleRow ? 1 : 2;
        for (let row = 0; row < visibleRows; row += 1) {
          const slideIndex = desktopSingleRow ? pairIndex : pairIndex * 2 + row;
          if (slideIndex >= slides.length) continue;

          const x =
            groupX +
            (singleRow ? (row === 0 ? -columnOffset : columnOffset) : 0);
          const normalizedX = clamp(x / (width * 0.5), -1.4, 1.4);
          const curveScale = 1 + bend * normalizedX * normalizedX;
          const actualX = x * (1 - 0.06 * bend * normalizedX * normalizedX);
          const texture = textures[slideIndex];
          const y = singleRow ? 0 : row === 0 ? rowOffset : -rowOffset;
          gl.bindTexture(gl.TEXTURE_2D, texture.texture);
          gl.uniform1f(uniforms.x, x);
          gl.uniform1f(uniforms.y, y);
          gl.uniform1f(uniforms.intro, easedIntro);
          gl.uniform1f(uniforms.aspect, texture.aspect);
          gl.uniform1f(uniforms.ready, texture.ready ? 1 : 0);
          gl.uniform1f(uniforms.shift, clamp(-pairDistance * 0.035, -0.05, 0.05));
          gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2);

          const label = labelRefs.current[slideIndex];
          if (!label) continue;
          const labelY =
            (singleRow ? 0 : row === 0 ? -rowOffset : rowOffset) * curveScale +
            (cardHeight * 0.5 + 24) * curveScale -
            lift * height * 0.5;
          label.style.transform =
            `translate3d(calc(-50% + ${actualX}px), calc(-50% + ${labelY}px), 0)`;
          label.style.visibility =
            Math.abs(x) <= width * 0.5 + cardWidth ? "visible" : "hidden";
        }
      }
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 1 / 60;
      lastFrame = now;
      if (wheelAt && now - wheelAt > 180) {
        target = clamp(Math.round(target), 0, pairCount - 1);
        wheelAt = 0;
      }
      if (intro < 1) {
        if (introStartedAt < 0) introStartedAt = now;
        intro = Math.min(1.5, (now - introStartedAt) / 1100);
        if (intro >= 1.5) intro = 1;
      }
      if (!dragging) {
        if (reducedMotion.matches) {
          position = target;
          velocity = 0;
        } else {
          const [nextPosition, nextVelocity] = springStep(position, velocity, target, dt);
          position = clamp(nextPosition, 0, pairCount - 1);
          velocity =
            position === nextPosition ? nextVelocity : 0;
        }
      }
      const nextIndex = clamp(Math.round(position), 0, pairCount - 1);
      if (nextIndex !== currentIndex) {
        currentIndex = nextIndex;
        setIndex(nextIndex);
      }
      draw();

      const settled =
        !dragging &&
        Math.abs(target - position) < 0.0005 &&
        Math.abs(velocity) < 0.001 &&
        (intro >= 1 || reducedMotion.matches);
      if (settled) {
        position = target;
        draw();
        lastFrame = 0;
      } else if (visible) {
        raf = requestAnimationFrame(frame);
      }
    };

    function kick() {
      if (!raf && visible && !disposed) raf = requestAnimationFrame(frame);
    }

    function clearAutoplay() {
      window.clearTimeout(autoplayTimer);
      autoplayTimer = 0;
    }

    function scheduleAutoplay() {
      clearAutoplay();
      if (
        pairCount < 2 ||
        !visible ||
        dragging ||
        hoverPaused ||
        focusPaused
      ) {
        return;
      }

      autoplayTimer = window.setTimeout(() => {
        autoplayTimer = 0;
        target = target >= pairCount - 1 ? 0 : target + 1;
        kick();
        scheduleAutoplay();
      }, 3000);
    }

    moveRef.current = (direction) => {
      target = clamp(target + direction, 0, pairCount - 1);
      kick();
      scheduleAutoplay();
    };

    const wheelTarget = wheelTargetRef?.current ?? root;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || slides.length < 2) return;
      const rootRect = root.getBoundingClientRect();
      const viewportCenterY = window.innerHeight / 2;
      if (viewportCenterY < rootRect.top || viewportCenterY > rootRect.bottom) {
        return;
      }
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
      const delta = event.deltaY * unit;
      if (delta === 0) return;

      const direction = Math.sign(delta);
      const atBoundary =
        (currentIndex === 0 && direction < 0 && target <= 0.001) ||
        (currentIndex === pairCount - 1 &&
          direction > 0 &&
          target >= pairCount - 1 - 0.001);
      if (atBoundary) return;

      event.preventDefault();
      target = clamp(target + delta / 120, 0, pairCount - 1);
      wheelAt = performance.now();
      kick();
      scheduleAutoplay();
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      clearAutoplay();
      pointerInteraction = true;
      focusPaused = false;
      dragging = true;
      pointerId = event.pointerId;
      dragStartX = lastPointerX = event.clientX;
      lastPointerTime = event.timeStamp;
      dragStartPosition = position;
      flickVelocity = 0;
      canvas.setPointerCapture(event.pointerId);
      kick();
    };

    const onMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      const { step } = getLayout();
      position = clamp(
        dragStartPosition - (event.clientX - dragStartX) / step,
        0,
        pairCount - 1
      );
      const elapsed = Math.max(1, event.timeStamp - lastPointerTime) / 1000;
      flickVelocity =
        flickVelocity * 0.6 +
        (-(event.clientX - lastPointerX) / step / elapsed) * 0.4;
      velocity = flickVelocity;
      lastPointerX = event.clientX;
      lastPointerTime = event.timeStamp;
      kick();
    };

    const onUp = (event: PointerEvent, cancelled = false) => {
      if (!dragging || event.pointerId !== pointerId) return;
      dragging = false;
      pointerInteraction = false;
      pointerId = -1;
      scheduleAutoplay();
      if (!cancelled && Math.abs(event.clientX - dragStartX) < 6) {
        const rect = canvas.getBoundingClientRect();
        const pointerX = event.clientX - rect.left - width * 0.5;
        const pointerY = height * 0.5 - (event.clientY - rect.top);
        const { singleRow, rowOffset, columnOffset, step, firstCardX } =
          getLayout();
        const bend = 0.28;
        const lift = width < 768 ? 0.2 : 0.1;
        const desktopSingleRow = width >= 768 && slides.length <= 10;

        for (let pairIndex = 0; pairIndex < pairCount; pairIndex += 1) {
          const groupX = firstCardX + (pairIndex - position) * step;

          const visibleRows = desktopSingleRow ? 1 : 2;
          for (let row = 0; row < visibleRows; row += 1) {
            const slideIndex = desktopSingleRow ? pairIndex : pairIndex * 2 + row;
            if (slideIndex >= slides.length) continue;
            const x =
              groupX +
              (singleRow ? (row === 0 ? -columnOffset : columnOffset) : 0);
            const normalizedX = clamp(x / (width * 0.5), -1.4, 1.4);
            const curveScale = 1 + bend * normalizedX * normalizedX;
            const actualX = x * (1 - 0.06 * bend * normalizedX * normalizedX);
            if (Math.abs(pointerX - actualX) > cardWidth * curveScale * 0.5) continue;
            const rowY = singleRow ? 0 : row === 0 ? rowOffset : -rowOffset;
            const cardY = rowY * curveScale + lift * height * 0.5;
            if (Math.abs(pointerY - cardY) <= cardHeight * curveScale * 0.5) {
              if (pairIndex === currentIndex) {
                onSelectRef.current?.(slideIndex);
              } else {
                target = pairIndex;
                velocity = 0;
                kick();
              }
              return;
            }
          }
        }
        return;
      }
      target = clamp(restFor(position, flickVelocity, 3), 0, pairCount - 1);
      velocity = flickVelocity;
      kick();
    };
    const onCancel = (event: PointerEvent) => onUp(event, true);

    const onMouseEnter = () => {
      hoverPaused = true;
      clearAutoplay();
    };

    const onMouseLeave = () => {
      hoverPaused = false;
      scheduleAutoplay();
    };

    const onFocus = () => {
      if (pointerInteraction) return;
      focusPaused = true;
      clearAutoplay();
    };

    const onBlur = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) {
        focusPaused = false;
        scheduleAutoplay();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target !== root) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        if (currentIndex >= pairCount - 1) return;
        event.preventDefault();
        moveRef.current(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        if (currentIndex <= 0) return;
        event.preventDefault();
        moveRef.current(-1);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelectRef.current?.(currentIndex);
      }
    };

    const onMotionChange = () => kick();
    const resizeObserver = new ResizeObserver(([entry]) => {
      resize(entry.contentRect.width, entry.contentRect.height);
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        setShown(true);
        kick();
        scheduleAutoplay();
      } else {
        clearAutoplay();
      }
    });

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onCancel);
    root.addEventListener("mouseenter", onMouseEnter);
    root.addEventListener("mouseleave", onMouseLeave);
    root.addEventListener("focus", onFocus);
    root.addEventListener("blur", onBlur);
    wheelTarget.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("keydown", onKeyDown);
    reducedMotion.addEventListener("change", onMotionChange);
    resizeObserver.observe(root);
    intersectionObserver.observe(root);
    resize(root.clientWidth, root.clientHeight);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearAutoplay();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      root.removeEventListener("mouseenter", onMouseEnter);
      root.removeEventListener("mouseleave", onMouseLeave);
      root.removeEventListener("focus", onFocus);
      root.removeEventListener("blur", onBlur);
      wheelTarget.removeEventListener("wheel", onWheel);
      root.removeEventListener("keydown", onKeyDown);
      reducedMotion.removeEventListener("change", onMotionChange);
      moveRef.current = () => {};
      textures.forEach(({ texture }) => {
        if (texture) gl.deleteTexture(texture);
      });
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [pairCount, slides, twoRowsDesktop, wheelTargetRef]);

  const slide = slides[index * 2] ?? slides[0];
  if (!slide) return null;

  return (
    <div
      ref={rootRef}
      className="clc-root"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected project carousel"
    >
      <div className="clc-glow" aria-hidden="true" />
      <canvas ref={canvasRef} className="clc-canvas" aria-hidden="true" />
      {webglUnavailable ? (
        <img className="clc-fallback" src={slide.image} alt={slide.alt ?? slide.title} />
      ) : null}
      <div className="clc-grain" aria-hidden="true" />
      <div className={`clc-card-labels${shown ? " clc-card-labels--shown" : ""}`}>
        {slides.map((project, slideIndex) => (
          <span
            key={`${project.image}-${project.title}`}
            ref={(element) => {
              labelRefs.current[slideIndex] = element;
            }}
            className="clc-card-label"
          >
            {project.title}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CurvedLensCarousel;
