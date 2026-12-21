import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LANTERN_WISHES, PERSONAL } from '../../data/birthdayData';
import { soundEngine } from '../../utils/soundEngine';

interface Level2LanternsProps {
  releasedIds: number[];
  onReleaseLantern: (id: number, x: number, y: number, tint: string) => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
}

export function Level2Lanterns({
  releasedIds,
  onReleaseLantern,
  onPrevLevel,
  onNextLevel,
}: Level2LanternsProps) {
  const allReleased = releasedIds.length === LANTERN_WISHES.length;
  const lastReleased = LANTERN_WISHES.find((l) => l.id === releasedIds[releasedIds.length - 1]);

  return (
    <section className="relative z-30 mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="text-center">
        <p className="text-xs font-medium text-[#fde68a] sm:text-sm">
          Level 2 – Sky Lantern Wishes · {releasedIds.length} / {LANTERN_WISHES.length} released
        </p>
        <h2
          className="font-display mt-2 text-3xl font-semibold text-[#fff7ed] text-glow-gold sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Send Five Wishes Into the Night
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-pink-100/80 sm:text-base">
          Tap each warm glowing lantern to release a birthday blessing for {PERSONAL.firstName}&apos;s fifteenth year.
        </p>
      </div>

      {/* Lantern Stage */}
      <div className="relative mt-10 flex min-h-[300px] items-end justify-center gap-4 overflow-hidden rounded-3xl glass-panel px-4 pb-10 pt-16 sm:gap-8 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fbbf24]/10 via-[#f472b6]/6 to-transparent"
        />

        {LANTERN_WISHES.map((lantern, index) => {
          const isReleased = releasedIds.includes(lantern.id);
          return (
            <button
              key={lantern.id}
              type="button"
              onClick={(e) => {
                if (isReleased) return;
                const rect = e.currentTarget.getBoundingClientRect();
                soundEngine.playLanternRelease();
                onReleaseLantern(lantern.id, rect.left + rect.width / 2, rect.top + rect.height / 2, lantern.tint);
              }}
              style={{
                animationDelay: `${index * 0.45}s`,
              }}
              className={`group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] ${
                isReleased
                  ? 'animate-lantern-ascend pointer-events-none'
                  : 'animate-float cursor-pointer transition-transform duration-200 hover:scale-110'
              }`}
            >
              {/* Lantern paper body */}
              <div
                className="relative flex h-24 w-16 flex-col items-center justify-end rounded-t-2xl rounded-b-lg pb-2 sm:h-28 sm:w-20"
                style={{
                  background: `radial-gradient(circle at 50% 65%, #fffbeb 0%, ${lantern.tint} 52%, rgba(124,45,18,0.85) 100%)`,
                  boxShadow: `0 0 36px ${lantern.tint}99, 0 0 70px ${lantern.tint}44`,
                }}
              >
                <span className="h-3 w-5 rounded-full bg-white/85 blur-[1px]" />
                <span className="mt-1 h-1 w-8 rounded-full bg-amber-950/60" />
              </div>
              <span className="mt-3 text-xs font-medium text-[#fff7ed]">{lantern.label}</span>
            </button>
          );
        })}

        {allReleased && (
          <div className="animate-reveal-up pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-2xl font-semibold text-[#fff7ed] text-glow-gold sm:text-3xl">
              Every lantern is glowing in the stars
            </p>
            <p className="mt-2 max-w-md text-sm text-pink-100/85">
              May each blessing travel gently alongside you throughout your 15th year, {PERSONAL.firstName}.
            </p>
          </div>
        )}
      </div>

      {/* Released Wishes Readout */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {LANTERN_WISHES.map((lantern) => {
          const isReleased = releasedIds.includes(lantern.id);
          return (
            <div
              key={lantern.id}
              className={`rounded-2xl border p-4 transition-all duration-300 ${
                isReleased
                  ? 'border-[#fde68a]/35 bg-white/[0.06] opacity-100'
                  : 'border-white/10 bg-white/[0.02] opacity-55'
              }`}
            >
              <p className="text-xs font-semibold" style={{ color: isReleased ? lantern.tint : '#f9a8d4' }}>
                {lantern.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-pink-50/90">
                {isReleased ? lantern.wish : 'Tap this lantern above to reveal its blessing.'}
              </p>
            </div>
          );
        })}
      </div>

      {lastReleased && !allReleased && (
        <p className="mt-5 text-center text-sm italic text-[#fde68a]/95">
          &ldquo;{lastReleased.wish}&rdquo;
        </p>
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
          Continue to Level 3
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
