import { useId, type ReactNode } from "react";
import type { ArtworkVariant, Project } from "@/types";

/**
 * Abstract cover art for projects without a screenshot. It is deliberately
 * diagrammatic so it can't be mistaken for the product's real interface.
 * Keep important shapes within x 110–690: the frame crops the sides.
 */
interface Paint {
  from: string;
  to: string;
  gradient: string;
}

function Chip({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  const width = label.length * 8.4 + 44;
  return (
    <g transform={`translate(${x - width / 2} ${y - 18})`}>
      <rect width={width} height="36" rx="18" fill="#0c1124" stroke="#fff" strokeOpacity="0.18" />
      <circle cx="18" cy="18" r="4" fill={color} />
      <text x="30" y="23" className="art-chip">
        {label}
      </text>
    </g>
  );
}

function IsoBox({ x, y, size, height, fill }: { x: number; y: number; size: number; height: number; fill: string }) {
  const w = size * 0.866;
  const d = size * 0.5;
  return (
    <g stroke="#fff" strokeOpacity="0.25" strokeLinejoin="round">
      <path d={`M${x - w} ${y}L${x} ${y + d}V${y + d + height}L${x - w} ${y + height}Z`} fill="#141a38" />
      <path d={`M${x} ${y + d}L${x + w} ${y}V${y + height}L${x} ${y + d + height}Z`} fill="#1d2652" />
      <path d={`M${x} ${y - d}L${x + w} ${y}L${x} ${y + d}L${x - w} ${y}Z`} fill={fill} fillOpacity="0.9" />
      <path d={`M${x - w / 2} ${y - d / 2}L${x + w / 2} ${y + d / 2}`} strokeOpacity="0.55" strokeWidth="7" />
    </g>
  );
}

/** PlayNear: discovery radar over a pitch, with the three user roles. */
function radar({ from, to, gradient }: Paint): ReactNode {
  const players = [
    [262, 252],
    [522, 418],
    [296, 450],
    [548, 280],
    [468, 190],
  ];
  return (
    <>
      <g transform="rotate(-10 400 340)" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="2">
        <rect x="160" y="175" width="480" height="330" rx="10" />
        <path d="M400 175V505" />
        <circle cx="400" cy="340" r="64" />
        <rect x="160" y="255" width="72" height="170" />
        <rect x="568" y="255" width="72" height="170" />
      </g>
      {[100, 165, 230].map((radius, index) => (
        <circle key={radius} cx="400" cy="340" r={radius} fill="none" stroke={gradient} strokeOpacity={0.6 - index * 0.16} strokeWidth="1.5" />
      ))}
      <g className="art-sweep">
        <path d="M400 340V110A230 230 0 0 1 599 225Z" fill={gradient} fillOpacity="0.18" />
        <path d="M400 340L599 225" stroke={to} strokeOpacity="0.8" strokeWidth="2" />
      </g>
      <circle cx="400" cy="340" r="70" fill="none" stroke={to} strokeWidth="2" className="art-ping" />
      <path d="M400 368c-6-9-56-58-56-100a56 56 0 1 1 112 0c0 42-50 91-56 100z" fill={gradient} />
      <circle cx="400" cy="268" r="20" fill="#0a0e1d" />
      {players.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="17" fill={to} fillOpacity="0.18" />
          <circle cx={cx} cy={cy} r="6" fill="#fff" />
        </g>
      ))}
      <Chip x={232} y={135} label="Parent / Athlete" color={to} />
      <Chip x={580} y={160} label="Academy Owner" color={from} />
      <Chip x={575} y={535} label="Admin" color={to} />
    </>
  );
}

/** Shrisiddhi: packed cartons linked to the four ERP modules. */
function packaging({ from, to, gradient }: Paint): ReactNode {
  return (
    <>
      <g stroke={gradient} strokeWidth="2" fill="none">
        <path className="art-dash" d="M215 165L352 292" />
        <path className="art-dash" d="M590 165L458 262" />
        <path className="art-dash" d="M215 560L318 470" />
        <path className="art-dash" d="M590 560L492 468" />
      </g>
      <ellipse cx="400" cy="560" rx="230" ry="46" fill={from} fillOpacity="0.14" />
      <IsoBox x={262} y={385} size={78} height={76} fill={gradient} />
      <IsoBox x={546} y={396} size={70} height={66} fill={gradient} />
      <IsoBox x={400} y={362} size={128} height={128} fill={gradient} />
      <IsoBox x={400} y={270} size={80} height={80} fill={gradient} />
      <Chip x={212} y={160} label="Admin" color={to} />
      <Chip x={590} y={160} label="Sales" color={from} />
      <Chip x={212} y={565} label="Production" color={from} />
      <Chip x={590} y={565} label="Accounting" color={to} />
    </>
  );
}

/** Uttam: the five workflows connected as a route. */
function workflow({ from, to, gradient }: Paint): ReactNode {
  const steps = [
    { x: 175, y: 190, label: "Booking" },
    { x: 325, y: 325, label: "Invoicing" },
    { x: 485, y: 190, label: "Dispatch" },
    { x: 610, y: 345, label: "Installation" },
    { x: 410, y: 475, label: "Service" },
  ];
  const route = "M175 190C255 190 245 325 325 325S405 190 485 190S530 345 610 345S520 475 410 475";
  return (
    <>
      <path d={route} fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="14" strokeLinecap="round" />
      <path d={route} fill="none" stroke={gradient} strokeWidth="3" className="art-dash" />
      {steps.map((step, index) => (
        <g key={step.label}>
          <circle cx={step.x} cy={step.y} r="38" fill="#0c1124" stroke={gradient} strokeWidth="2.5" />
          <text x={step.x} y={step.y + 9} textAnchor="middle" className="art-label" fontSize="26">
            {index + 1}
          </text>
          <Chip x={step.x} y={step.y + 66} label={step.label} color={index % 2 ? from : to} />
        </g>
      ))}
    </>
  );
}

/** Aqua J1: an abstract calendar over moving water. */
function calendar({ from, to, gradient }: Paint): ReactNode {
  const marked = new Set([9, 16, 17, 18, 29]);
  const wave = (y: number) => `M-60 ${y}q70-44 140 0t140 0t140 0t140 0t140 0t140 0t140 0`;
  return (
    <>
      <rect x="156" y="112" width="488" height="424" rx="30" fill="#0c1124" fillOpacity="0.82" stroke="#fff" strokeOpacity="0.15" />
      <rect x="186" y="146" width="150" height="16" rx="8" fill={gradient} />
      <circle cx="568" cy="154" r="13" fill="none" stroke="#fff" strokeOpacity="0.3" />
      <circle cx="606" cy="154" r="13" fill="none" stroke="#fff" strokeOpacity="0.3" />
      {Array.from({ length: 35 }, (_, index) => (
        <rect
          key={index}
          x={186 + (index % 7) * 62}
          y={196 + Math.floor(index / 7) * 64}
          width="52"
          height="52"
          rx="14"
          fill={marked.has(index) ? gradient : "#fff"}
          fillOpacity={marked.has(index) ? 0.95 : 0.065}
        />
      ))}
      <g className="art-wave" fill="none" strokeWidth="3">
        <path d={wave(552)} stroke={to} strokeOpacity="0.75" />
        <path d={wave(586)} stroke={from} strokeOpacity="0.5" />
      </g>
    </>
  );
}

/** Foundation: stacked pages and a globe for a multilingual, multi-page site. */
function multilingual({ from, to, gradient }: Paint): ReactNode {
  return (
    <>
      {[-10, 10, 0].map((angle) => (
        <rect
          key={angle}
          x="255"
          y="130"
          width="290"
          height="390"
          rx="26"
          transform={`rotate(${angle} 400 325)`}
          fill="#0c1124"
          fillOpacity="0.85"
          stroke="#fff"
          strokeOpacity={angle ? 0.12 : 0.22}
        />
      ))}
      <circle cx="400" cy="325" r="108" fill="none" stroke={gradient} strokeWidth="3" />
      <g fill="none" stroke={gradient} strokeWidth="2" strokeOpacity="0.8">
        <ellipse cx="400" cy="325" rx="48" ry="108" />
        <ellipse cx="400" cy="325" rx="86" ry="108" />
        <path d="M292 325H508M307 270H493M307 380H493" />
      </g>
      <circle cx="400" cy="325" r="108" fill="none" stroke={to} strokeWidth="2" className="art-ping" />
      <Chip x={222} y={170} label="Multi-page" color={to} />
      <Chip x={580} y={225} label="Responsive" color={from} />
      <Chip x={400} y={560} label="Multilingual" color={to} />
    </>
  );
}

/** Fallback for Ishan Villa if its screenshot is removed. */
function villa({ to, gradient }: Paint): ReactNode {
  return (
    <>
      <circle cx="560" cy="170" r="46" fill={gradient} />
      <path d="M-20 520L200 250L330 400L470 220L820 520Z" fill="#141a38" stroke={gradient} strokeWidth="2" />
      <path d="M270 520V390L400 290L530 390V520Z" fill="#0c1124" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
      <rect x="372" y="430" width="56" height="90" rx="6" fill={gradient} />
      <rect x="298" y="420" width="44" height="40" rx="6" fill={to} fillOpacity="0.7" />
      <rect x="458" y="420" width="44" height="40" rx="6" fill={to} fillOpacity="0.7" />
      <Chip x={400} y={570} label="Villa booking" color={to} />
    </>
  );
}

/** VFM Admin: the seven sections around a hub. */
function modules({ from, to, gradient }: Paint): ReactNode {
  const labels = ["Dashboard", "Users", "Products", "Inspections", "Customers", "Tracking", "Orders"];
  const nodes = labels.map((label, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / labels.length;
    return { label, x: 400 + Math.cos(angle) * 228, y: 340 + Math.sin(angle) * 208 };
  });
  return (
    <>
      {nodes.map((node) => (
        <line key={node.label} x1="400" y1="340" x2={node.x} y2={node.y} stroke={gradient} strokeOpacity="0.55" strokeWidth="1.5" className="art-dash" />
      ))}
      <g className="art-orbit">
        <circle cx="400" cy="340" r="128" fill="none" stroke="#fff" strokeOpacity="0.28" strokeDasharray="2 14" strokeWidth="3" />
      </g>
      <circle cx="400" cy="340" r="90" fill="none" stroke={to} strokeWidth="2" className="art-ping" />
      <circle cx="400" cy="340" r="76" fill={gradient} />
      <text x="400" y="352" textAnchor="middle" className="art-label" fontSize="36">
        VFM
      </text>
      {nodes.map((node, index) => (
        <Chip key={node.label} x={node.x} y={node.y} label={node.label} color={index % 2 ? from : to} />
      ))}
    </>
  );
}

const scenes: Record<ArtworkVariant, (paint: Paint) => ReactNode> = {
  radar,
  packaging,
  workflow,
  calendar,
  multilingual,
  villa,
  modules,
};

export function ProjectArtwork({ project }: { project: Project }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [from, to] = project.accent;

  return (
    <svg viewBox="0 0 800 720" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#151b38" />
          <stop offset="1" stopColor="#080b14" />
        </linearGradient>
        <linearGradient id={`${id}line`} gradientUnits="userSpaceOnUse" x1="160" y1="160" x2="640" y2="520">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <radialGradient id={`${id}a`}>
          <stop offset="0" stopColor={from} stopOpacity="0.55" />
          <stop offset="1" stopColor={from} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}b`}>
          <stop offset="0" stopColor={to} stopOpacity="0.34" />
          <stop offset="1" stopColor={to} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}grid`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#fff" strokeOpacity="0.055" />
        </pattern>
      </defs>
      <rect width="800" height="720" fill={`url(#${id}bg)`} />
      <rect width="800" height="720" fill={`url(#${id}grid)`} />
      <circle cx="170" cy="150" r="340" fill={`url(#${id}a)`} />
      <circle cx="660" cy="590" r="320" fill={`url(#${id}b)`} />
      {scenes[project.artwork]({ from, to, gradient: `url(#${id}line)` })}
      <text x="400" y="655" textAnchor="middle" className="art-watermark">
        {project.shortName}
      </text>
    </svg>
  );
}
