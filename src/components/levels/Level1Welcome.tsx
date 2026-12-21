import { useEffect, useState } from 'react';
import { ArrowRight, Check, Gift, X } from 'lucide-react';
import { ASSETS, GIFT_WISHES, GiftWish, PERSONAL } from '../../data/birthdayData';
import { soundEngine } from '../../utils/soundEngine';

interface Level1WelcomeProps {
  openedGiftIds: number[];
  onOpenGift: (id: number, x: number, y: number, color: string) => void;
  onNextLevel: () => void;
  onJumpToLevel: (level: number) => void;
}

export function Level1Welcome({
  openedGiftIds,
  onOpenGift,
  onNextLevel,
  onJumpToLevel,
}: Level1WelcomeProps) {
  const [activeWish, setActiveWish] = useState<GiftWish | null>(null);
  const allOpened = openedGiftIds.length === GIFT_WISHES.length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveWish(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleGiftClick = (wish: GiftWish, event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    soundEngine.playGiftOpen();
    onOpenGift(wish.id, cx, cy, wish.ribbonColor);
    setActiveWish(wish);
  };

  return (
    <section className="relative z-30 mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
      {/* Breathtaking Welcome Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-pink-200/20 box-glow-soft">
        <img
          src={ASSETS.twilightHero}
          alt="Enchanted twilight garden lit with warm fairy lights and twinkling stars"
          referrerPolicy="no-referrer"
          className="h-[340px] w-full object-cover object-center sm:h-[400px] lg:h-[440px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,8,28,0.45) 0%, rgba(13,8,28,0.34) 38%, rgba(13,8,28,0.88) 92%, rgba(13,8,28,0.96) 100%)',
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="mb-3 text-xs font-medium tracking-wide text-[#fde68a]/95 sm:text-sm">
            Level 1 – Magical Welcome · Celebrating {PERSONAL.age} Years · Created by {PERSONAL.createdBy}
          </p>
          <h1
            className="font-display max-w-3xl text-4xl font-semibold leading-tight text-[#fff7ed] text-glow-rose sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Happy 15th Birthday, {PERSONAL.name}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-pink-100/90 sm:text-base">
            Step into an enchanted birthday adventure filled with glowing lanterns, fluttering butterflies, secret stars, and forty-six heartfelt wishes crafted just for you by {PERSONAL.createdBy}.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#gift-boxes-grid"
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#f472b6] via-[#fb7185] to-[#fde68a] px-6 py-3 text-sm font-semibold text-[#1a0d2e] shadow-lg shadow-pink-500/25 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7ed]"
            >
              <Gift className="h-4 w-4" />
              Open Your 10 Gifts
            </a>
            <button
              type="button"
              onClick={() => onJumpToLevel(4)}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-pink-200/30 bg-[#0d081c]/55 px-5 py-3 text-sm font-medium text-[#fff7ed] backdrop-blur-md transition-colors duration-200 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
            >
              Jump to Butterflies
            </button>
          </div>
        </div>
      </div>

      {/* 10 Floating Gift Boxes Section */}
      <div id="gift-boxes-grid" className="mt-14 scroll-mt-20">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-pink-200/15 pb-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#fff7ed] sm:text-3xl">
              Ten Floating Birthday Gifts
            </h2>
            <p className="mt-1.5 text-sm text-pink-100/75">
              Tap every glowing gift box to unwrap a unique birthday wish written for your fifteenth year.
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm tabular-nums text-[#fde68a]">
            <span>
              Gifts opened: <strong className="font-semibold text-[#fff7ed]">{openedGiftIds.length} / {GIFT_WISHES.length}</strong>
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {GIFT_WISHES.map((wish) => {
            const isOpened = openedGiftIds.includes(wish.id);
            return (
              <button
                key={wish.id}
                type="button"
                onClick={(e) => handleGiftClick(wish, e)}
                style={{ animationDelay: wish.floatDelay }}
                className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border p-5 text-center transition-all duration-200 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] ${
                  wish.altFloat ? 'animate-float-alt' : 'animate-float'
                } ${
                  isOpened
                    ? 'border-[#fde68a]/40 bg-white/[0.06]'
                    : 'border-pink-200/20 bg-white/[0.04] hover:border-pink-200/45 hover:bg-white/[0.08]'
                }`}
              >
                {/* Gift Box Graphic */}
                <div
                  className="relative mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl shadow-lg transition-transform duration-200 group-hover:scale-105"
                  style={{
                    background: wish.boxGradient,
                    boxShadow: isOpened ? `0 8px 24px ${wish.glowColor}` : `0 12px 32px ${wish.glowColor}`,
                  }}
                >
                  {/* Vertical & horizontal satin ribbons */}
                  <span
                    className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 opacity-95"
                    style={{ backgroundColor: wish.ribbonColor }}
                  />
                  <span
                    className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 opacity-95"
                    style={{ backgroundColor: wish.ribbonColor }}
                  />
                  {/* Bow knot */}
                  <span
                    className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full shadow"
                    style={{ backgroundColor: wish.ribbonColor }}
                  >
                    {isOpened ? (
                      <Check className="h-4 w-4 text-[#1a0d2e]" strokeWidth={2.75} />
                    ) : (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#1a0d2e]/30" />
                    )}
                  </span>
                  {!isOpened && <span className="gift-shimmer-bar" />}
                </div>

                <span className="text-xs font-medium tabular-nums text-pink-200/70">
                  Gift {String(wish.id).padStart(2, '0')}
                </span>
                <span className="mt-1 line-clamp-1 text-sm font-medium text-[#fff7ed]">
                  {isOpened ? wish.theme : 'Tap to unwrap'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Continue Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl glass-panel px-6 py-5 sm:flex-row">
          <div>
            <p className="font-display text-lg font-semibold text-[#fff7ed]">
              {allOpened
                ? 'All 10 wishes unwrapped!'
                : `Keep unwrapping or continue anytime (${GIFT_WISHES.length - openedGiftIds.length} gifts left)`}
            </p>
            <p className="mt-0.5 text-sm text-pink-100/75">
              {allOpened
                ? 'Ready to release glowing sky lanterns into the night sky, Simran?'
                : 'Next up: Level 2 – Sky Lantern Wishes.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playLevelChime();
              onNextLevel();
            }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#fde68a] to-[#f9a8d4] px-6 py-3 text-sm font-semibold text-[#1a0d2e] shadow-lg shadow-amber-300/20 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7ed]"
          >
            Continue to Level 2
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Gift Wish Reveal Modal */}
      {activeWish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090514]/75 p-4 backdrop-blur-md"
          onClick={() => setActiveWish(null)}
        >
          <div
            className="animate-reveal-up relative w-full max-w-lg overflow-hidden rounded-3xl glass-panel-strong p-7 box-glow-gold sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveWish(null)}
              aria-label="Close wish card"
              className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-pink-200/20 bg-white/5 text-pink-100 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className="mb-5 h-1.5 w-16 rounded-full"
              style={{ background: activeWish.boxGradient }}
            />
            <p className="text-xs font-medium text-[#fde68a]">
              Gift {String(activeWish.id).padStart(2, '0')} of {GIFT_WISHES.length} · {activeWish.theme}
            </p>
            <h3
              id="gift-modal-title"
              className="font-display mt-2 text-2xl font-semibold text-[#fff7ed] sm:text-3xl"
            >
              {activeWish.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-pink-50/95">
              {activeWish.message}
            </p>

            <div className="mt-7 flex items-center justify-between border-t border-pink-200/15 pt-5">
              <span className="text-xs text-pink-200/75">
                For {PERSONAL.name} · From {PERSONAL.createdBy}
              </span>
              <button
                type="button"
                onClick={() => {
                  const nextId = activeWish.id < GIFT_WISHES.length ? activeWish.id + 1 : null;
                  if (nextId) {
                    const nextWish = GIFT_WISHES.find((w) => w.id === nextId);
                    if (nextWish) {
                      soundEngine.playGiftOpen();
                      onOpenGift(nextWish.id, window.innerWidth / 2, window.innerHeight / 2, nextWish.ribbonColor);
                      setActiveWish(nextWish);
                      return;
                    }
                  }
                  setActiveWish(null);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-white/12 px-4 py-2 text-xs font-semibold text-[#fff7ed] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
              >
                {activeWish.id < GIFT_WISHES.length ? 'Next Gift' : 'Keep Exploring'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
