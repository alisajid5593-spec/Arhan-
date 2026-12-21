import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CONSTELLATION_STARS, PERSONAL } from '../../data/birthdayData';
import { soundEngine } from '../../utils/soundEngine';

interface Level5ConstellationProps {
  connectedCount: number;
  onConnectNext: (x: number, y: number) => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
}

export function Level5Constellation({
  connectedCount,
  onConnectNext,
  onPrevLevel,
  onNextLevel,
}: Level5ConstellationProps) {
  const isComplete = connectedCount >= CONSTELLATION_STARS.length;
  const activeStar = connectedCount > 0 ? CONSTELLATION_STARS[Math.min(connectedCount - 1, CONSTELLATION_STARS.length - 1)] : null;

  return (
    <section className="relative z-30 mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="text-center">
        <p className="text-xs font-medium text-[#fde68a] sm:text-sm">
          Level 5 – Star Constellation · Connected: {connectedCount} / {CONSTELLATION_STARS.length}
        </p>
        <h2
          className="font-display mt-2 text-3xl font-semibold text-[#fff7ed] text-glow-rose sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Trace {PERSONAL.firstName}&apos;s Crown
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-pink-100/80 sm:text-base">
          Tap the numbered stars in order to draw a constellation dedicated to your fifteenth birthday across the sky.
        </p>
      </div>

      {/* Interactive Constellation Board */}
      <div className="relative mt-10 h-[340px] w-full overflow-hidden rounded-3xl glass-panel box-glow-soft sm:h-[380px]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {/* Faint guide dashed line */}
          <polyline
            points={CONSTELLATION_STARS.map((s) => `${s.x},${s.y}`).join(' ')}
            fill="none"
            stroke="rgba(251, 207, 232, 0.16)"
            strokeWidth="0.45"
            strokeDasharray="1.5 1.8"
          />
          {/* Illuminated connected path */}
          {connectedCount > 1 && (
            <polyline
              points={CONSTELLATION_STARS.slice(0, connectedCount)
                .map((s) => `${s.x},${s.y}`)
                .join(' ')}
              fill="none"
              stroke="url(#constellationGrad)"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <defs>
            <linearGradient id="constellationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f9a8d4" />
              <stop offset="100%" stopColor="#d8b4fe" />
            </linearGradient>
          </defs>
        </svg>

        {CONSTELLATION_STARS.map((star, idx) => {
          const isLit = idx < connectedCount;
          const isNext = idx === connectedCount;
          return (
            <button
              key={star.id}
              type="button"
              onClick={(e) => {
                if (!isNext) return;
                const rect = e.currentTarget.getBoundingClientRect();
                soundEngine.playStarCatch(idx);
                onConnectNext(rect.left + rect.width / 2, rect.top + rect.height / 2);
              }}
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
              aria-label={`Constellation star ${star.id}: ${star.label}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] ${
                isNext ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold tabular-nums transition-all duration-300 ${
                  isLit
                    ? 'bg-gradient-to-br from-[#fde68a] to-[#f472b6] text-[#1a0d2e] shadow-[0_0_28px_rgba(253,230,138,0.85)]'
                    : isNext
                    ? 'animate-star-pulse border-2 border-[#fde68a] bg-[#fde68a]/20 text-[#fff7ed] shadow-[0_0_24px_rgba(253,230,138,0.55)]'
                    : 'border border-pink-200/25 bg-white/5 text-pink-200/60'
                }`}
              >
                {star.id}
              </span>
              <span className="mt-2 whitespace-nowrap text-xs font-medium text-[#fff7ed]">
                {star.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Poetic Message Reveal */}
      <div className="mt-7 rounded-2xl glass-panel p-6 text-center sm:p-8">
        {isComplete ? (
          <div className="animate-reveal-up">
            <p className="text-xs font-medium text-[#fde68a]">The Constellation of {PERSONAL.name}</p>
            <p className="font-display mx-auto mt-3 max-w-2xl text-xl leading-relaxed text-[#fff7ed] sm:text-2xl">
              &ldquo;Fifteen years of turning ordinary moments into soft golden light. May your stars stay aligned toward joy, kindness, confidence, and every dream your heart quietly holds.&rdquo;
            </p>
            <p className="mt-4 text-sm text-pink-200/80">— Written for your 15th birthday by {PERSONAL.createdBy}</p>
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-pink-100/85 sm:text-base">
            {activeStar
              ? `“${activeStar.line}” — Tap star ${connectedCount + 1} next.`
              : 'Begin by tapping the glowing star numbered 1.'}
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrevLevel}
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-pink-200/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-pink-100 transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playLevelChime();
            onNextLevel();
          }}
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#fde68a] to-[#f9a8d4] px-6 py-3 text-sm font-semibold text-[#1a0d2e] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7ed]"
        >
          Continue to Level 6
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
