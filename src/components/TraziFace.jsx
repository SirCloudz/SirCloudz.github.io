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
    <g className={`tf-eye tf-eye--${side}`} style={{ transformOrigin: `${x}px 56px` }}>
      <rect className="tf-open" x={x - 12.2} y="41" width="24.4" height="30" rx="10" />
      <path className="tf-closed" d={`M${x - 11} 60Q${x} 46 ${x + 11} 60`} />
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
      <rect x="3.84" y="20.68" width="120.32" height="86.64" rx="16" fill="#131417" stroke="#484a52" />
      <g ref={gazeRef} className="tf-gaze">
        <g className="tf-blink">
          <Eye x={35.2} side="left" />
          <Eye x={92.8} side="right" />
        </g>
        <circle className="tf-dot" cx="64" cy="94.4" r="5.5" />
        <path className="tf-smile" d="M52 88Q64 102 76 88" />
      </g>
    </svg>
  );
}
