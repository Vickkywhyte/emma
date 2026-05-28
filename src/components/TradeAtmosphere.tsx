import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  r: number;
  g: number;
  b: number;
  vx: number;
  vy: number;
  opacity: number;
  opacityDir: number;
  age: number;
  maxAge: number;
}

const PALETTE = [
  { r: 212, g: 163, b: 115 }, // warm gold
  { r: 232, g: 200, b: 122 }, // light amber
  { r: 254, g: 245, b: 213 }, // cream white
  { r: 245, g: 228, b: 163 }, // golden white
  { r: 198, g: 155, b:  90 }, // deeper gold
  { r: 248, g: 236, b: 190 }, // pale champagne
];

function makeParticle(width: number, height: number, spreadY = true): Particle {
  const col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
  return {
    x: Math.random() * width,
    y: spreadY ? Math.random() * height : height + 8,
    radius: Math.random() * 2.2 + 0.6,
    r: col.r,
    g: col.g,
    b: col.b,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -(Math.random() * 0.35 + 0.08),
    opacity: Math.random() * 0.45 + 0.25,
    opacityDir: Math.random() > 0.5 ? 1 : -1,
    age: 0,
    maxAge: Math.random() * 320 + 220,
  };
}

const TradeAtmosphere = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const COUNT = 70;
    const particles: Particle[] = Array.from({ length: COUNT }, () =>
      makeParticle(canvas.width, canvas.height, true)
    );

    let raf: number;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x   += p.vx;
        p.y   += p.vy;
        p.age++;
        p.opacity += p.opacityDir * 0.004;
        if (p.opacity >= 0.85) p.opacityDir = -1;
        if (p.opacity <= 0.08) p.opacityDir =  1;

        // Glow: radial gradient from particle center
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4.5);
        glow.addColorStop(0,   `rgba(${p.r},${p.g},${p.b},${(p.opacity * 1.1).toFixed(2)})`);
        glow.addColorStop(0.4, `rgba(${p.r},${p.g},${p.b},${(p.opacity * 0.5).toFixed(2)})`);
        glow.addColorStop(1,   `rgba(${p.r},${p.g},${p.b},0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4.5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Reset when above canvas or old
        if (p.y < -12 || p.age > p.maxAge) {
          particles[i] = makeParticle(canvas.width, canvas.height, false);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 2, willChange: "transform" }}
    />
  );
};

export default TradeAtmosphere;
