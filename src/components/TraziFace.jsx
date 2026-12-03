import { useEffect, useRef, useState } from "react";

// Secuencia de expresiones en reposo; "neutral" se repite para que sea la habitual.
const IDLE = ["neutral", "happy", "neutral", "wink", "neutral", "surprised"];
const IDLE_MS = 2600;
const REACTION_MS = 1600;
const GAZE = 7; // desplazamiento máximo de la mirada, en unidades del viewBox
const REACH = 320; // distancia del cursor a la que la mirada llega al máximo

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Eye({ x, side }) {
  return (
    <g className={`tf-eye tf-eye--${side}`} style={{ transformOrigin: `${x}px 58px` }}>
      <rect className="tf-open" x={x - 9.8} y="46" width="19.6" height="24" rx="6.5" />
      <path className="tf-closed" d={`M${x - 9} 60Q${x} 48 ${x + 9} 60`} />
    </g>
  );
}

export default function TraziFace({ className = "" }) {
  const svgRef = useRef(null);
  const gazeRef = useRef(null);
  const [idle, setIdle] = useState(0);
  const [hover, setHover] = useState(false);
  const [reaction, setReaction] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return;
    let lastMove = -Infinity;

    const look = (x, y) => {
      gazeRef.current.style.transform = `translate(${x * GAZE}px, ${y * GAZE}px)`;
    };

    function onMove(e) {
      if (e.pointerType !== "mouse") return;
      lastMove = performance.now();
      const box = svgRef.current.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, dist / REACH);
      look((dx / dist) * pull, (dy / dist) * pull);
    }

    const timer = setInterval(() => {
      setIdle((i) => (i + 1) % IDLE.length);
      // Sin mouse (o quieto), mira a su alrededor por su cuenta.
      if (performance.now() - lastMove > 3000) {
        look(Math.random() * 2 - 1, (Math.random() * 2 - 1) * 0.6);
      }
    }, IDLE_MS);

    window.addEventListener("pointermove", onMove);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useEffect(() => {
    if (!reaction) return;
    const timer = setTimeout(() => setReaction(false), REACTION_MS);
    return () => clearTimeout(timer);
  }, [reaction]);

  const mood = reaction ? "surprised" : hover ? "happy" : IDLE[idle];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 128 128"
      className={`trazi-face ${className}`}
      data-mood={mood}
      aria-hidden="true"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onClick={() => setReaction(true)}
    >
      <defs>
        <radialGradient id="tf-skin" cx="50%" cy="30%" r="75%">
          <stop offset="0" stopColor="#2a1766" />
          <stop offset="1" stopColor="#0a0e1a" />
        </radialGradient>
        <linearGradient id="tf-ring" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="118" y2="118">
          <stop offset="0" stopColor="#00f0ff" />
          <stop offset="0.5" stopColor="#00a3ff" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id="tf-ink" gradientUnits="userSpaceOnUse" x1="30" y1="44" x2="98" y2="98">
          <stop offset="0" stopColor="#8bf8ff" />
          <stop offset="0.5" stopColor="#7cc7ff" />
          <stop offset="1" stopColor="#d3a6ff" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="53.8" fill="url(#tf-skin)" />
      <circle className="tf-ring" cx="64" cy="64" r="53.8" />
      <g ref={gazeRef} className="tf-gaze">
        <g className="tf-blink">
          <Eye x={41} side="left" />
          <Eye x={87} side="right" />
        </g>
        <circle className="tf-dot" cx="64" cy="88" r="4.5" />
        <path className="tf-smile" d="M50 84Q64 101 78 84" />
      </g>
    </svg>
  );
}
