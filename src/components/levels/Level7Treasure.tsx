import { useState } from 'react';
import { ArrowLeft, PartyPopper, RotateCcw, Sparkles } from 'lucide-react';
import { ASSETS, PERSONAL, TREASURE_WISHES, WishCategory } from '../../data/birthdayData';
import { soundEngine } from '../../utils/soundEngine';

interface Level7TreasureProps {
  chestOpened: boolean;
  onOpenChest: () => void;
  onTriggerFireworks: () => void;
  onTriggerConfetti: () => void;
  onCardSparkle: (x: number, y: number, color: string) => void;
  onPrevLevel: () => void;
  onRestartAdventure: () => void;
}

const CATEGORIES: WishCategory[] = ['All', 'Joy & Love', 'Dreams & Future', 'Turning 15', 'From Arhan'];

export function Level7Treasure({
  chestOpened,
  onOpenChest,
  onTriggerFireworks,
  onTriggerConfetti,
  onCardSparkle,
  onPrevLevel,
  onRestartAdventure,
}: Level7TreasureProps) {
  const [selectedCategory, setSelectedCategory] = useState<WishCategory>('All');
  const [openingAnim, setOpeningAnim] = useState(false);

  const visibleWishes =
    selectedCategory === 'All'
      ? TREASURE_WISHES
      : TREASURE_WISHES.filter((w) => w.category === selectedCategory);

  const handleOpenClick = () => {
    if (chestOpened || openingAnim) return;
    setOpeningAnim(true);
    soundEngine.playChestFanfare();
    window.setTimeout(() => {
      onOpenChest();
      setOpeningAnim(false);
    }, 520);
  };

  return (
    <section className="relative z-30 mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
      {!chestOpened ? (
        /* Locked Glowing Treasure Chest Stage */
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="text-xs font-medium text-[#fde68a] sm:text-sm">
            Level 7 – Treasure Chest · Grand Finale for {PERSONAL.name}
          </p>
          <h2
            className="font-display mt-2 text-3xl font-semibold text-[#fff7ed] text-glow-gold sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Your Birthday Treasure Awaits
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-pink-100/80 sm:text-base">
            Inside this enchanted chest wait thirty glowing birthday wishes, fireworks, butterflies, confetti, and a final note crafted just for your fifteenth birthday.
          </p>

          <button
            type="button"
            onClick={handleOpenClick}
            className={`group relative mt-10 cursor-pointer overflow-hidden rounded-[2rem] border border-[#fde68a]/40 p-2 transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] box-glow-gold ${
              openingAnim ? 'animate-chest-shake' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className="animate-light-beam pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#f472b6]/35 via-[#fde68a]/35 to-[#c084fc]/35 blur-2xl"
            />
            <img
              src={ASSETS.treasureChest}
              alt="Ornate ivory and rose-gold enchanted treasure chest glowing warmly from inside"
              referrerPolicy="no-referrer"
              className="relative z-10 h-64 w-64 rounded-[1.6rem] object-cover sm:h-80 sm:w-80"
            />
          </button>

          <button
            type="button"
            onClick={handleOpenClick}
            className="mt-8 inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl bg-gradient-to-r from-[#fde68a] via-[#f9a8d4] to-[#f472b6] px-8 py-4 text-base font-semibold text-[#1a0d2e] shadow-xl shadow-pink-500/30 transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7ed]"
          >
            <Sparkles className="h-5 w-5" />
            Open Treasure Chest
          </button>

          <button
            type="button"
            onClick={onPrevLevel}
            className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-pink-200/75 transition-colors hover:text-[#fff7ed]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Level 6
          </button>
        </div>
      ) : (
        /* Opened Grand Finale Celebration & 30 Wish Cards */
        <div className="animate-reveal-up">
          {/* Giant Glowing Celebration Banner */}
          <div className="relative overflow-hidden rounded-[2rem] glass-panel-strong px-6 py-12 text-center box-glow-gold sm:px-10 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  'radial-gradient(circle at 20% 20%, rgba(244,114,182,0.28), transparent 45%), radial-gradient(circle at 80% 25%, rgba(253,230,138,0.24), transparent 45%), radial-gradient(circle at 50% 95%, rgba(196,181,253,0.24), transparent 50%)',
              }}
            />
            <div className="relative z-10">
              <p className="text-xs font-medium tracking-wide text-[#fde68a] sm:text-sm">
                Celebrating {PERSONAL.name} · Turning {PERSONAL.age} · Created with love by {PERSONAL.createdBy}
              </p>

              <h1
                className="font-display mt-4 text-4xl font-bold leading-tight text-[#fff7ed] text-glow-gold sm:text-6xl lg:text-7xl"
                style={{ textWrap: 'balance' }}
              >
                🎉 HAPPY BIRTHDAY! 🎉
              </h1>

              <p className="font-display mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-pink-50 sm:text-2xl lg:text-3xl">
                {PERSONAL.heroFinaleMessage}
              </p>

              <p className="mx-auto mt-4 max-w-xl text-sm text-pink-100/80 sm:text-base">
                Thank you for journeying through all seven chapters, {PERSONAL.firstName}. May every wish waiting in your treasure chest below shine across your fifteenth year.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playChestFanfare();
                    onTriggerFireworks();
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#fde68a] to-[#f9a8d4] px-6 py-3 text-sm font-semibold text-[#1a0d2e] shadow-lg shadow-amber-300/20 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7ed]"
                >
                  <Sparkles className="h-4 w-4" />
                  Launch Fireworks
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playGiftOpen();
                    onTriggerConfetti();
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-pink-200/30 bg-white/10 px-5 py-3 text-sm font-medium text-[#fff7ed] transition-colors hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
                >
                  <PartyPopper className="h-4 w-4" />
                  Confetti &amp; Balloons
                </button>
                <button
                  type="button"
                  onClick={onRestartAdventure}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-pink-200/20 bg-white/5 px-5 py-3 text-sm font-medium text-pink-100 transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Play Again
                </button>
              </div>
            </div>
          </div>

          {/* 30 Premium Animated Wish Cards */}
          <div className="mt-14">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-pink-200/15 pb-5 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#fff7ed] sm:text-3xl">
                  Thirty Treasure Wishes for {PERSONAL.firstName}
                </h2>
                <p className="mt-1.5 text-sm text-pink-100/75">
                  Tap any card to send a burst of starlight across the screen.
                </p>
              </div>

              {/* Clean Interactive Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1 rounded-xl border border-pink-200/15 bg-white/[0.04] p-1">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] ${
                        active
                          ? 'bg-gradient-to-r from-[#f472b6]/80 to-[#fde68a]/85 text-[#1a0d2e]'
                          : 'text-pink-100/75 hover:bg-white/10 hover:text-[#fff7ed]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleWishes.map((wish, idx) => (
                <button
                  key={wish.id}
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    soundEngine.playSparkle();
                    onCardSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, wish.accent);
                  }}
                  style={{
                    animationDelay: `${Math.min(idx * 35, 500)}ms`,
                  }}
                  className="animate-reveal-up group relative flex cursor-pointer flex-col items-start overflow-hidden rounded-2xl glass-panel p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#fde68a]/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
                >
                  <span
                    aria-hidden="true"
                    className="mb-4 block h-1 w-10 rounded-full transition-all duration-200 group-hover:w-16"
                    style={{ backgroundColor: wish.accent, boxShadow: `0 0 12px ${wish.accent}` }}
                  />
                  <p className="text-xs font-medium tabular-nums text-pink-200/70">
                    Wish {String(wish.id).padStart(2, '0')} · {wish.category}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[#fff7ed]">
                    {wish.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-pink-50/90">
                    {wish.message}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Closing Signature Footer */}
          <footer className="mt-16 border-t border-pink-200/15 pt-10 text-center">
            <p className="font-display text-2xl text-[#fde68a] text-glow-gold">
              Happy 15th Birthday, {PERSONAL.name}
            </p>
            <p className="mt-2 text-sm text-pink-100/80">
              Handcrafted with warmth, starlight, and best wishes by {PERSONAL.createdBy}.
            </p>
          </footer>
        </div>
      )}
    </section>
  );
}
