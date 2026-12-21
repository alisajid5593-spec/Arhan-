import { useMemo } from 'react';

interface ButterfliesLayerProps {
  count?: number;
  interactive?: boolean;
  onTapButterfly?: (x: number, y: number, color: string) => void;
}

interface ButterflyConfig {
  id: number;
  left: number;
  top: number;
  size: number;
  colorA: string;
  colorB: string;
  duration: number;
  delay: number;
  animationName: string;
}

const WING_PALETTES = [
  ['#f9a8d4', '#f472b6'],
  ['#fde68a', '#fbbf24'],
  ['#d8b4fe', '#a855f7'],
  ['#bae6fd', '#818cf8'],
  ['#fda4af', '#fb7185'],
  ['#fdba74', '#f472b6'],
];

export function ButterfliesLayer({
  count = 6,
  interactive = false,
  onTapButterfly,
}: ButterfliesLayerProps) {
  const butterflies = useMemo<ButterflyConfig[]>(() => {
    const anims = ['butterflyDriftA', 'butterflyDriftB', 'butterflyDriftC'];
    return Array.from({ length: count }, (_, idx) => {
      const [colorA, colorB] = WING_PALETTES[idx % WING_PALETTES.length];
      return {
        id: idx,
        left: 8 + ((idx * 17) % 80),
        top: 14 + ((idx * 23) % 68),
        size: 26 + (idx % 3) * 8,
        colorA,
        colorB,
        duration: 13 + (idx % 4) * 3.2,
        delay: (idx % 5) * -2.2,
        animationName: anims[idx % anims.length],
      };
    });
  }, [count]);

  return (
    <div
      className={`fixed inset-0 z-20 overflow-hidden ${interactive ? 'pointer-events-none' : 'pointer-events-none'}`}
      aria-hidden={!interactive}
    >
      {butterflies.map((b) => (
        <button
          key={b.id}
          type="button"
          tabIndex={interactive ? 0 : -1}
          aria-label="Fluttering butterfly"
          onClick={(e) => {
            if (!interactive || !onTapButterfly) return;
            const rect = e.currentTarget.getBoundingClientRect();
            onTapButterfly(rect.left + rect.width / 2, rect.top + rect.height / 2, b.colorA);
          }}
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animation: `${b.animationName} ${b.duration}s ease-in-out ${b.delay}s infinite`,
            filter: `drop-shadow(0 0 10px ${b.colorA})`,
          }}
          className={`absolute will-change-transform focus:outline-none ${
            interactive ? 'pointer-events-auto cursor-pointer transition-transform hover:scale-125' : 'pointer-events-none'
          }`}
        >
          <svg viewBox="0 0 64 56" className="h-full w-full overflow-visible">
            {/* Left wing */}
            <g className="butterfly-wing-left">
              <path
                d="M31 28 C18 6, 2 10, 6 24 C8 32, 19 32, 31 29 Z"
                fill={b.colorA}
                opacity="0.92"
              />
              <path
                d="M31 30 C19 32, 10 38, 16 48 C21 54, 29 44, 31 31 Z"
                fill={b.colorB}
                opacity="0.88"
              />
            </g>
            {/* Right wing */}
            <g className="butterfly-wing-right">
              <path
                d="M33 28 C46 6, 62 10, 58 24 C56 32, 45 32, 33 29 Z"
                fill={b.colorA}
                opacity="0.92"
              />
              <path
                d="M33 30 C45 32, 54 38, 48 48 C43 54, 35 44, 33 31 Z"
                fill={b.colorB}
                opacity="0.88"
              />
            </g>
            {/* Body */}
            <ellipse cx="32" cy="30" rx="2.1" ry="11" fill="#fff7ed" opacity="0.92" />
            <circle cx="32" cy="18" r="2.2" fill="#fff7ed" opacity="0.95" />
          </svg>
        </button>
      ))}
    </div>
  );
}
