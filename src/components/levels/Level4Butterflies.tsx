import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ASSETS, PERSONAL, STAR_MESSAGES, StarMessage } from '../../data/birthdayData';
import { soundEngine } from '../../utils/soundEngine';

interface Level4ButterfliesProps {
  collectedStarIds: number[];
  onCollectStar: (star: StarMessage, x: number, y: number) => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
}

export function Level4Butterflies({
  collectedStarIds,
  onCollectStar,
  onPrevLevel,
  onNextLevel,
}: Level4ButterfliesProps) {
  const allCollected = collectedStarIds.length === STAR_MESSAGES.length;
  const activeStar = STAR_MESSAGES.find((s) => s.id === collectedStarIds[collectedStarIds.length - 1]);

  return (
    <section className="relative z-30 mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="text-center">
        <p className="text-xs font-medium text-[#fde68a] sm:text-sm">
          Level 4 – Butterfly Challenge · Stars collected: {collectedStarIds.length} / {STAR_MESSAGES.length}
        </p>
        <h2
          className="font-display mt-2 text-3xl font-semibold text-[#fff7ed] text-glow-gold sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Catch Six Glowing Stars
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-pink-100/85 sm:text-base">
          Under a glowing aurora sky filled with dancing butterflies, tap each shining star to uncover a surprise birthday message for {PERSONAL.firstName}.
        </p>
      </div>

      {/* Glowing Magical Night Sky Arena */}
      <div className="relative mt-8 h-[420px] w-full overflow-hidden rounded-3xl border border-pink-200/25 box-glow-gold sm:h-[470px]">
        <img
          src={ASSETS.nightSky}
          alt="Magical starry night sky with pastel rose, lavender, and gold aurora ribbons over blooming hills"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.08] object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(253,230,138,0.06) 0%, rgba(13,8,28,0.28) 70%, rgba(13,8,28,0.58) 100%)',
          }}
        />

        {/* Local fluttering butterflies inside the night meadow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { left: '14%', top: '44%', color: '#f9a8d4', delay: '0s', size: 28 },
            { left: '36%', top: '32%', color: '#fde68a', delay: '-2.5s', size: 24 },
            { left: '62%', top: '28%', color: '#d8b4fe', delay: '-4s', size: 30 },
            { left: '80%', top: '52%', color: '#bae6fd', delay: '-1.2s', size: 25 },
            { left: '46%', top: '68%', color: '#fda4af', delay: '-3.1s', size: 26 },
          ].map((bf, i) => (
            <div
              key={i}
              style={{
                left: bf.left,
                top: bf.top,
                width: `${bf.size}px`,
                height: `${bf.size}px`,
                animation: `butterflyDrift${i % 2 === 0 ? 'A' : 'B'} ${12 + i * 2}s ease-in-out ${bf.delay} infinite`,
                filter: `drop-shadow(0 0 10px ${bf.color})`,
              }}
              className="absolute"
            >
              <svg viewBox="0 0 64 56" className="h-full w-full overflow-visible">
                <g className="butterfly-wing-left">
                  <path d="M31 28 C18 6, 2 10, 6 24 C8 32, 19 32, 31 29 Z" fill={bf.color} opacity="0.92" />
                  <path d="M31 30 C19 32, 10 38, 16 48 C21 54, 29 44, 31 31 Z" fill="#fff7ed" opacity="0.6" />
                </g>
                <g className="butterfly-wing-right">
                  <path d="M33 28 C46 6, 62 10, 58 24 C56 32, 45 32, 33 29 Z" fill={bf.color} opacity="0.92" />
                  <path d="M33 30 C45 32, 54 38, 48 48 C43 54, 35 44, 33 31 Z" fill="#fff7ed" opacity="0.6" />
                </g>
                <ellipse cx="32" cy="30" rx="2" ry="10" fill="#fff7ed" />
              </svg>
            </div>
          ))}
        </div>

        {/* 6 Glowing Collectible Stars */}
        {STAR_MESSAGES.map((star) => {
          const isCollected = collectedStarIds.includes(star.id);
          return (
            <button
              key={star.id}
              type="button"
              onClick={(e) => {
                if (isCollected) return;
                const rect = e.currentTarget.getBoundingClientRect();
                soundEngine.playStarCatch(collectedStarIds.length);
                onCollectStar(star, rect.left + rect.width / 2, rect.top + rect.height / 2);
              }}
              aria-label={isCollected ? `${star.title} collected` : `Collect glowing star ${star.id}`}
              style={{
                left: `${star.xPercent}%`,
                top: `${star.yPercent}%`,
                animationDelay: star.delay,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7ed] ${
                isCollected
                  ? 'cursor-default opacity-80'
                  : 'animate-star-pulse cursor-pointer transition-transform duration-200 hover:scale-125'
              }`}
            >
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16">
                {!isCollected && (
                  <span
                    className="absolute inset-0 rounded-full blur-md"
                    style={{ backgroundColor: star.glow, opacity: 0.65 }}
                  />
                )}
                <svg viewBox="0 0 64 64" className="relative z-10 h-11 w-11 sm:h-12 sm:w-12" style={{ filter: `drop-shadow(0 0 12px ${star.color})` }}>
                  <path
                    d="M32 4 L39 24 L60 25 L43 38 L49 58 L32 46 L15 58 L21 38 L4 25 L25 24 Z"
                    fill={isCollected ? '#fef9c3' : star.color}
                    stroke="#fffbeb"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
                {isCollected && (
                  <span className="absolute -bottom-1 -right-1 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-[#1a0d2e] text-[#fde68a] ring-1 ring-[#fde68a]/70">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </div>
              <span className="mt-1 block whitespace-nowrap text-[11px] font-medium text-[#fff7ed] drop-shadow">
                {isCollected ? `Star ${star.id}` : 'Tap star'}
              </span>
            </button>
          );
        })}

        {/* Floating latest reveal toast inside sky */}
        {activeStar && (
          <div className="animate-reveal-up pointer-events-none absolute inset-x-4 bottom-4 mx-auto max-w-xl rounded-2xl glass-panel-strong px-5 py-4 text-center sm:bottom-6">
            <p className="text-xs font-medium" style={{ color: activeStar.color }}>
              {activeStar.title} · Star {activeStar.id} of {STAR_MESSAGES.length}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#fff7ed]">{activeStar.message}</p>
          </div>
        )}
      </div>

      {/* All 6 Surprise Messages Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STAR_MESSAGES.map((star) => {
          const isCollected = collectedStarIds.includes(star.id);
          return (
            <div
              key={star.id}
              className={`rounded-2xl border p-5 transition-all duration-300 ${
                isCollected
                  ? 'border-pink-200/30 bg-white/[0.06]'
                  : 'border-white/10 bg-white/[0.025] opacity-60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tabular-nums" style={{ color: isCollected ? star.color : '#f9a8d4' }}>
                  Star {String(star.id).padStart(2, '0')}
                </p>
                <span className="text-[11px] text-pink-200/70">{isCollected ? 'Revealed' : 'Waiting in sky'}</span>
              </div>
              <h3 className="font-display mt-1.5 text-lg font-semibold text-[#fff7ed]">
                {isCollected ? star.title : 'Hidden Surprise Wish'}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-pink-100/85">
                {isCollected
                  ? star.message
                  : 'Tap this glowing star above among the butterflies to reveal its message.'}
              </p>
            </div>
          );
        })}
      </div>

      {allCollected && (
        <div className="animate-reveal-up mt-8 rounded-2xl glass-panel-strong px-6 py-5 text-center box-glow-soft">
          <p className="font-display text-xl font-semibold text-[#fde68a]">
            You gathered all six shining stars, {PERSONAL.name}!
          </p>
          <p className="mt-1 text-sm text-pink-100/85">
            Every star carries a wish from {PERSONAL.createdBy} into the next chapter of your journey.
          </p>
        </div>
      )}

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
          Continue to Level 5
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
