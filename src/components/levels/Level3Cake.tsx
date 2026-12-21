import { useState } from 'react';
import { ArrowLeft, ArrowRight, Wind } from 'lucide-react';
import { ASSETS, PERSONAL } from '../../data/birthdayData';
import { soundEngine } from '../../utils/soundEngine';

interface Level3CakeProps {
  extinguishedIds: number[];
  secretWish: string;
  onExtinguishCandle: (id: number, x: number, y: number) => void;
  onExtinguishAll: () => void;
  onRelightAll: () => void;
  onChangeWish: (wish: string) => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
}

const CANDLES = Array.from({ length: PERSONAL.age }, (_, i) => i + 1);

export function Level3Cake({
  extinguishedIds,
  secretWish,
  onExtinguishCandle,
  onExtinguishAll,
  onRelightAll,
  onChangeWish,
  onPrevLevel,
  onNextLevel,
}: Level3CakeProps) {
  const [wishSealed, setWishSealed] = useState(false);
  const allOut = extinguishedIds.length === CANDLES.length;

  return (
    <section className="relative z-30 mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="text-center">
        <p className="text-xs font-medium text-[#fde68a] sm:text-sm">
          Level 3 – Fifteen Candles · {extinguishedIds.length} / {PERSONAL.age} blown out
        </p>
        <h2
          className="font-display mt-2 text-3xl font-semibold text-[#fff7ed] text-glow-rose sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Make a Wish on Fifteen Candles
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-pink-100/80 sm:text-base">
          One glowing candle for every wonderful year of your life, {PERSONAL.name}. Tap each flame to blow it out and make a silent wish.
        </p>
      </div>

      <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Cake Portrait */}
        <div className="overflow-hidden rounded-3xl border border-pink-200/20 box-glow-soft lg:col-span-5">
          <img
            src={ASSETS.birthdayCake}
            alt="Two-tier ivory and blush-pink 15th birthday cake with pressed flowers and macarons"
            referrerPolicy="no-referrer"
            className="h-full min-h-[280px] w-full object-cover"
          />
        </div>

        {/* Right: Interactive 15 Candles & Wish Box */}
        <div className="flex flex-col justify-between rounded-3xl glass-panel p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-[#fff7ed]">
                {allOut ? 'All fifteen candles are glowing in smoke!' : 'Tap the flames to blow them out'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  if (allOut) {
                    onRelightAll();
                    setWishSealed(false);
                  } else {
                    soundEngine.playCandleBlow();
                    onExtinguishAll();
                  }
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-pink-200/25 bg-white/8 px-3.5 py-2 text-xs font-medium text-[#fde68a] transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
              >
                <Wind className="h-3.5 w-3.5" />
                {allOut ? 'Relight candles' : 'Blow out all'}
              </button>
            </div>

            {/* 15 Interactive Candles */}
            <div className="mt-6 grid grid-cols-5 gap-3 sm:gap-4">
              {CANDLES.map((num) => {
                const isOut = extinguishedIds.includes(num);
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={(e) => {
                      if (isOut) return;
                      const rect = e.currentTarget.getBoundingClientRect();
                      soundEngine.playCandleBlow();
                      onExtinguishCandle(num, rect.left + rect.width / 2, rect.top + 16);
                    }}
                    aria-label={isOut ? `Candle ${num} blown out` : `Blow out candle ${num}`}
                    className={`group relative flex h-24 cursor-pointer flex-col items-center justify-end rounded-xl border pb-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] ${
                      isOut
                        ? 'border-white/10 bg-white/[0.02]'
                        : 'border-amber-200/25 bg-amber-100/[0.04] hover:border-amber-200/50 hover:bg-amber-100/[0.08]'
                    }`}
                  >
                    {/* Flame or smoke */}
                    {!isOut ? (
                      <div className="relative mb-1 flex flex-col items-center">
                        <span
                          className="animate-candle-flicker block h-6 w-3.5 rounded-full"
                          style={{
                            animationDelay: `${(num % 5) * 0.14}s`,
                            background:
                              'radial-gradient(circle at 50% 70%, #ffffff 0%, #fde68a 42%, #fb923c 82%, transparent 100%)',
                            boxShadow: '0 0 18px rgba(253, 230, 138, 0.85)',
                          }}
                        />
                      </div>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="animate-smoke-puff mb-1 block h-3 w-3 rounded-full bg-pink-100/50 blur-[2px]"
                      />
                    )}
                    {/* Wick */}
                    <span className="h-1.5 w-0.5 bg-amber-200/70" />
                    {/* Wax body */}
                    <span
                      className="flex h-10 w-4 items-end justify-center rounded-t-sm rounded-b text-[10px] font-semibold tabular-nums text-[#1a0d2e]"
                      style={{
                        background: isOut
                          ? 'linear-gradient(180deg, #e2e8f0 0%, #94a3b8 100%)'
                          : num % 2 === 0
                          ? 'linear-gradient(180deg, #fce7f3 0%, #f472b6 100%)'
                          : 'linear-gradient(180deg, #fef9c3 0%, #f59e0b 100%)',
                      }}
                    >
                      {num}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Personal Secret Wish Prompt */}
          <div className="mt-7 border-t border-pink-200/15 pt-6">
            <label htmlFor="secret-wish-input" className="block text-xs font-medium text-[#fde68a]">
              Whisper a private 15th birthday wish (optional — stays only on your screen)
            </label>
            <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
              <input
                id="secret-wish-input"
                type="text"
                value={secretWish}
                onChange={(e) => {
                  onChangeWish(e.target.value);
                  setWishSealed(false);
                }}
                placeholder="Type a dream you want to come true at 15..."
                className="min-w-0 flex-1 rounded-xl border border-pink-200/20 bg-[#0d081c]/70 px-4 py-2.5 text-sm text-[#fff7ed] placeholder:text-pink-200/40 focus:border-[#fde68a]/60 focus:outline-none focus:ring-2 focus:ring-[#fde68a]/30"
              />
              <button
                type="button"
                onClick={() => {
                  if (!secretWish.trim()) return;
                  soundEngine.playStarCatch(5);
                  setWishSealed(true);
                }}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-xl bg-white/12 px-5 py-2.5 text-sm font-medium text-[#fff7ed] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
              >
                {wishSealed ? 'Wish saved to the stars' : 'Send to stars'}
              </button>
            </div>
            {wishSealed && (
              <p className="mt-2 text-xs text-pink-200/85">
                Your wish has been tucked safely into the night sky for {PERSONAL.firstName}&apos;s 15th year.
              </p>
            )}
          </div>
        </div>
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
          Continue to Level 4
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
