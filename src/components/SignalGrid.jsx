import { useEffect, useRef } from "react";

const CELL = 64;
const TRAIL = 150;
const SPEED = 28; // px por segundo
const LIGHT = 220; // radio de luz del cursor
const COLORS = ["255, 255, 255", "230, 231, 234", "180, 182, 189"];
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Retícula de Trazi con señales que viajan por sus líneas, como mensajes hacia el núcleo.
export default function SignalGrid() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, raf = 0, last = 0, signals = [];

    function spawn() {
      const start = [Math.round((Math.random() * w) / CELL) * CELL, Math.round((Math.random() * h) / CELL) * CELL];
      return { points: [start], dir: pick(DIRS), left: CELL, color: pick(COLORS), life: 14 + Math.random() * 12, age: 0 };
    }

    function advance(s, dt) {
      s.age += dt;
      let dist = SPEED * dt;
      while (dist > 0) {
        const step = Math.min(dist, s.left);
        const [x, y] = s.points[0];
        s.points.unshift([x + s.dir[0] * step, y + s.dir[1] * step]);
        s.left -= step;
        dist -= step;
        if (s.left <= 0) {
          s.left = CELL;
          if (Math.random() < 0.4) s.dir = pick(DIRS.filter((d) => d[0] * s.dir[0] + d[1] * s.dir[1] === 0));
        }
      }
      let length = 0;
      for (let i = 1; i < s.points.length; i++) {
        length += Math.abs(s.points[i][0] - s.points[i - 1][0]) + Math.abs(s.points[i][1] - s.points[i - 1][1]);
        if (length > TRAIL) s.points.length = i + 1;
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.beginPath();
      for (let x = 0; x <= w; x += CELL) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
      for (let y = 0; y <= h; y += CELL) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
      ctx.stroke();

      for (let x = 0; x <= w; x += CELL) {
        for (let y = 0; y <= h; y += CELL) {
          const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / LIGHT);
          const size = 2 + near * 3;
          ctx.fillStyle = near ? `rgba(255, 255, 255, ${0.12 + near * 0.6})` : "rgba(255, 255, 255, 0.08)";
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }

      ctx.lineWidth = 1.5;
      for (const s of signals) {
        const fade = Math.max(0, Math.min(1, s.age, s.life - s.age)) * 0.35;
        const n = s.points.length;
        for (let i = 1; i < n; i++) {
          ctx.strokeStyle = `rgba(${s.color}, ${fade * (1 - i / n)})`;
          ctx.beginPath();
          ctx.moveTo(...s.points[i - 1]);
          ctx.lineTo(...s.points[i]);
          ctx.stroke();
        }
        const [x, y] = s.points[0];
        ctx.fillStyle = `rgba(${s.color}, ${fade})`;
        ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
      }
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      signals = signals.map((s) => (s.age > s.life ? spawn() : s));
      signals.forEach((s) => advance(s, dt));
      draw();
      raf = requestAnimationFrame(frame);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduced.matches) {
        signals = [];
        draw();
        return;
      }
      if (document.hidden) return;
      const count = Math.max(6, Math.min(18, Math.round((w * h) / 80000)));
      while (signals.length < count) signals.push(spawn());
      signals.length = count;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    }

    function onMove(e) {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={ref} className="h-full w-full" />
    </div>
  );
}
