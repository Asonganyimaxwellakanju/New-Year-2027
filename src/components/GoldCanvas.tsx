"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";

export interface GoldCanvasHandle {
  /** A soft fountain of gold dust, as if released from the envelope. */
  bloom: (x: number, y: number) => void;
  /** One slow willow firework. Coordinates are fractions of the viewport. */
  firework: (x: number, y: number, size?: number) => void;
}

interface Mote {
  x: number;
  y: number;
  depth: number;
  phase: number;
  speed: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  drag: number;
  gravity: number;
  width: number;
  /** Recent positions, newest last. Empty for dust, which leaves no trail. */
  trail: number[] | null;
  tone: string;
}

const TONES = ["255,240,200", "240,205,130", "217,170,90"];
const TRAIL_POINTS = 16;
const MAX_SPARKS = 700;

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function glowSprite() {
  const size = 32;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const g = sprite.getContext("2d")!;
  const gradient = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,243,208,1)");
  gradient.addColorStop(0.16, "rgba(240,206,132,0.75)");
  gradient.addColorStop(0.5, "rgba(200,150,70,0.16)");
  gradient.addColorStop(1, "rgba(200,150,70,0)");
  g.fillStyle = gradient;
  g.fillRect(0, 0, size, size);
  return sprite;
}

interface Props {
  ref?: Ref<GoldCanvasHandle>;
  reducedMotion: boolean;
}

export function GoldCanvas({ ref, reducedMotion }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);

  useImperativeHandle(
    ref,
    () => ({
      bloom(x, y) {
        if (reducedMotion) return;
        for (let i = 0; i < 90; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
          const speed = 60 + Math.random() * 260;
          sparks.current.push({
            x: x + (Math.random() - 0.5) * 120,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            age: -Math.random() * 0.9,
            life: 1.8 + Math.random() * 1.8,
            drag: 1.1,
            gravity: -6,
            width: 3 + Math.random() * 7,
            trail: null,
            tone: "",
          });
        }
      },
      firework(fx, fy, size = 1) {
        if (reducedMotion || sparks.current.length > MAX_SPARKS) return;
        const x = fx * window.innerWidth;
        const y = fy * window.innerHeight;
        const reach = Math.min(window.innerWidth, 900) * 0.62 * size;
        const count = 84;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + Math.random() * 0.08;
          // Vary the speed so the burst has a full centre, not a hollow ring.
          const speed = reach * (0.28 + 0.72 * Math.sqrt(Math.random()));
          sparks.current.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            age: 0,
            life: 2 + Math.random() * 1.3,
            drag: 2.1,
            gravity: 46,
            width: 0.9 + Math.random() * 0.9,
            trail: [],
            tone: pick(TONES),
          });
        }
      },
    }),
    [reducedMotion],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;

    const sprite = glowSprite();
    let motes: Mote[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(nextWidth * ratio);
      canvas.height = Math.round(nextHeight * ratio);
      g.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.round(Math.min(95, Math.max(34, (nextWidth * nextHeight) / 13000)));
      if (motes.length !== count || nextWidth !== width) {
        motes = Array.from({ length: count }, () => ({
          x: Math.random() * nextWidth,
          y: Math.random() * nextHeight,
          // Weighted toward the distance; only a few motes drift up close.
          depth: 0.2 + Math.random() ** 3 * 0.8,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 0.8,
        }));
      }
      width = nextWidth;
      height = nextHeight;
      if (reducedMotion) draw(0, 0);
    };

    const drawMotes = (time: number, dt: number) => {
      for (const m of motes) {
        m.y -= m.depth * m.speed * 13 * dt;
        m.x += Math.sin(time * 0.25 * m.speed + m.phase) * 5 * m.depth * dt;
        if (m.y < -20) {
          m.y = height + 20;
          m.x = Math.random() * width;
        }
        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.9 * m.speed + m.phase);
        const size = 4 + m.depth * 11;
        g.globalAlpha = (0.18 + m.depth * 0.6) * twinkle;
        g.drawImage(sprite, m.x - size / 2, m.y - size / 2, size, size);
      }
    };

    const drawSparks = (dt: number) => {
      const alive: Spark[] = [];
      for (const s of sparks.current) {
        s.age += dt;
        if (s.age >= s.life) continue;
        alive.push(s);
        if (s.age < 0) continue;

        const damping = Math.exp(-s.drag * dt);
        s.vx *= damping;
        s.vy = s.vy * damping + s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const remaining = 1 - s.age / s.life;

        if (!s.trail) {
          g.globalAlpha = Math.min(1, s.age * 5) * remaining * 0.9;
          g.drawImage(sprite, s.x - s.width / 2, s.y - s.width / 2, s.width, s.width);
          continue;
        }

        s.trail.push(s.x, s.y);
        if (s.trail.length > TRAIL_POINTS * 2) s.trail.splice(0, 2);
        g.lineWidth = s.width;
        g.strokeStyle = `rgb(${s.tone})`;
        const points = s.trail.length / 2;
        for (let i = 1; i < points; i++) {
          g.globalAlpha = (i / points) * remaining ** 1.2 * 0.85;
          g.beginPath();
          g.moveTo(s.trail[i * 2 - 2], s.trail[i * 2 - 1]);
          g.lineTo(s.trail[i * 2], s.trail[i * 2 + 1]);
          g.stroke();
        }
      }
      sparks.current = alive;
    };

    function draw(time: number, dt: number) {
      g!.clearRect(0, 0, width, height);
      g!.globalCompositeOperation = "lighter";
      g!.lineCap = "round";
      drawMotes(time, dt);
      drawSparks(dt);
      g!.globalAlpha = 1;
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(now / 1000, dt);
      frame = requestAnimationFrame(tick);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    // Browsers pause animation frames in hidden tabs, so no extra handling.
    if (!reducedMotion) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 h-lvh w-full"
    />
  );
}
