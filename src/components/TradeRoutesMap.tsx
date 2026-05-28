import { useEffect, useRef, useState } from "react";

const ROUTES = [
  { id: "r1", d: "M 178,88  Q 95,230  385,298",  delay: 0,    dur: "5s",  dotDur: "4.8s" },
  { id: "r2", d: "M 220,72  Q 370, 30  545,180",  delay: 0.4,  dur: "5.8s",dotDur: "5.4s" },
  { id: "r3", d: "M 148,118 Q 200,160  330,175",  delay: 0.8,  dur: "3.5s",dotDur: "3.2s" },
  { id: "r4", d: "M 220,72  Q 390,200  600,295",  delay: 1.2,  dur: "6.2s",dotDur: "5.8s" },
  { id: "r5", d: "M 178,88  Q 340, 80  545,180",  delay: 1.8,  dur: "4.8s",dotDur: "4.4s" },
];

const EU_NODES = [
  { cx: 178, cy: 88,  label: "London"    },
  { cx: 220, cy: 72,  label: "Hamburg"   },
  { cx: 148, cy: 118, label: "Lisbon"    },
  { cx: 196, cy: 100, label: "Amsterdam" },
];

const AF_NODES = [
  { cx: 330, cy: 175, label: "Casablanca" },
  { cx: 385, cy: 298, label: "Lagos"      },
  { cx: 545, cy: 180, label: "Cairo"      },
  { cx: 600, cy: 295, label: "Nairobi"    },
];

const TradeRoutesMap = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="kara-trade-map"
      className="relative overflow-hidden py-16 px-6 md:px-12"
      style={{
        background: "linear-gradient(135deg, #fdf8f0 0%, #f5ead6 45%, #faf4e8 100%)",
      }}
    >
      {/* Decorative ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, #e8c87a 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #d4a373 0%, transparent 70%)", filter: "blur(70px)" }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div
          className="text-center mb-10"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#a07848] font-semibold mb-2">
            Live Trade Intelligence
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#4e3629] mb-2 font-libre">
            Global-Africa Trade Routes
          </h2>
          <p className="text-[#7a5c49] max-w-xl mx-auto text-sm md:text-base">
            Real-time facilitation flows connecting European markets with Africa's fastest-growing economies.
          </p>
        </div>

        {/* SVG Map */}
        <div
          className="relative w-full"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s",
          }}
        >
          <svg
            viewBox="0 0 760 430"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto"
            aria-label="Animated trade routes map connecting Europe and Africa"
          >
            <defs>
              {/* Gold gradient for routes */}
              <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#c9a46a" stopOpacity="0.9" />
                <stop offset="40%"  stopColor="#f0d88a" stopOpacity="1"   />
                <stop offset="60%"  stopColor="#f5e6a3" stopOpacity="1"   />
                <stop offset="100%" stopColor="#c9a46a" stopOpacity="0.9" />
              </linearGradient>

              {/* Glow filter */}
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Strong node glow */}
              <filter id="nodeGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ocean / background wash */}
            <rect x="0" y="0" width="760" height="430" fill="rgba(250,242,225,0)" />

            {/* Europe silhouette (stylized) */}
            <g opacity="0.22" fill="#8a6b3a">
              <polygon points="
                80,55  100,38  140,32  190,46  238,48  260,38
                292,50  274,68  246,88  226,110 196,118
                162,128 118,120  88,102  72,84
              " />
            </g>

            {/* Africa silhouette (stylized) */}
            <g opacity="0.22" fill="#8a6b3a">
              <polygon points="
                322,155  360,138  400,143  442,155  470,170
                490,200  510,232  515,268  510,302  490,332
                462,360  432,386  400,400  370,395  342,375
                322,346  306,312  302,276  312,242  318,208
              " />
            </g>

            {/* Region labels */}
            <text x="185" y="145" textAnchor="middle" fontSize="10"
              fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="2"
              fill="#876e4B" opacity="0.7">EUROPE</text>

            <text x="415" y="280" textAnchor="middle" fontSize="10"
              fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="2"
              fill="#876e4B" opacity="0.7">AFRICA</text>

            {/* Trade route paths — draw-on animation triggered by `visible` */}
            {ROUTES.map((route) => (
              <path
                key={route.id}
                d={route.d}
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="1.6"
                strokeLinecap="round"
                filter="url(#glow)"
                strokeDasharray="2000"
                style={
                  visible
                    ? {
                        strokeDashoffset: 0,
                        transition: `stroke-dashoffset ${route.dur} cubic-bezier(0.4,0,0.2,1) ${route.delay}s`,
                        willChange: "stroke-dashoffset",
                      }
                    : { strokeDashoffset: 2000 }
                }
              />
            ))}

            {/* Moving pulse dots — only render after visible */}
            {visible &&
              ROUTES.map((route) => (
                <circle key={`dot-${route.id}`} r="3.5" fill="#f5e6a3" filter="url(#glow)">
                  <animateMotion
                    dur={route.dotDur}
                    repeatCount="indefinite"
                    begin={`${route.delay + 1}s`}
                  >
                    <mpath href={`#path-ref-${route.id}`} />
                  </animateMotion>
                </circle>
              ))}

            {/* Hidden reference paths for animateMotion */}
            {ROUTES.map((route) => (
              <path key={`ref-${route.id}`} id={`path-ref-${route.id}`} d={route.d} fill="none" stroke="none" />
            ))}

            {/* European city nodes */}
            {EU_NODES.map((node) => (
              <g key={node.label} filter="url(#nodeGlow)">
                <circle cx={node.cx} cy={node.cy} r="10" fill="#e8c87a" opacity="0.18" />
                <circle cx={node.cx} cy={node.cy} r="5"  fill="#d4a050" opacity="0.6"
                  style={visible ? { animation: "nodePulse 2.4s ease-in-out infinite" } : {}}
                />
                <circle cx={node.cx} cy={node.cy} r="2.5" fill="#f5e6a3" />
                <text x={node.cx} y={node.cy - 13} textAnchor="middle" fontSize="7.5"
                  fontFamily="Inter, sans-serif" fill="#7a5c30" opacity="0.85" fontWeight="600">
                  {node.label}
                </text>
              </g>
            ))}

            {/* African city nodes */}
            {AF_NODES.map((node) => (
              <g key={node.label} filter="url(#nodeGlow)">
                <circle cx={node.cx} cy={node.cy} r="10" fill="#e8c87a" opacity="0.18" />
                <circle cx={node.cx} cy={node.cy} r="5"  fill="#d4a050" opacity="0.6"
                  style={visible ? { animation: "nodePulse 2.4s ease-in-out infinite 0.6s" } : {}}
                />
                <circle cx={node.cx} cy={node.cy} r="2.5" fill="#f5e6a3" />
                <text x={node.cx} y={node.cy - 13} textAnchor="middle" fontSize="7.5"
                  fontFamily="Inter, sans-serif" fill="#7a5c30" opacity="0.85" fontWeight="600">
                  {node.label}
                </text>
              </g>
            ))}

            {/* Live indicator */}
            <g transform="translate(672,22)">
              <circle cx="0" cy="0" r="4" fill="#22c55e" opacity="0.9">
                <animate attributeName="opacity" values="0.9;0.2;0.9" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <text x="10" y="4" fontSize="8.5" fontFamily="Inter,sans-serif" fill="#4e3629" opacity="0.7" fontWeight="600">
                LIVE
              </text>
            </g>
          </svg>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-3 gap-4 mt-8 max-w-xl mx-auto text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 1s cubic-bezier(0.16,1,0.3,1) 0.6s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.6s",
          }}
        >
          {[
            { value: "5", label: "Active Routes" },
            { value: "4+", label: "African Hubs" },
            { value: "3+", label: "EU Gateways" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#876e4B] font-libre">{value}</div>
              <div className="text-xs uppercase tracking-widest text-[#8a6b56] font-medium mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TradeRoutesMap;
