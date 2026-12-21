import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOOM_QUALITIES, PERSONAL } from '../../data/birthdayData';
import { soundEngine } from '../../utils/soundEngine';

interface Level6GardenProps {
  bloomedIds: number[];
  onBloomFlower: (id: number, x: number, y: number, color: string) => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
}

export function Level6Garden({
  bloomedIds,
  onBloomFlower,
  onPrevLevel,
  onNextLevel,
}: Level6GardenProps) {
  const allBloomed = bloomedIds.length === BLOOM_QUALITIES.length;

  return (
    <section className="relative z-30 mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="text-center">
        <p className="text-xs font-medium text-[#fde68a] sm:text-sm">
          Level 6 – Garden of Blooms · Flowers opened: {bloomedIds.length} / {BLOOM_QUALITIES.length}
        </p>
        <h2
          className="font-display mt-2 text-3xl font-semibold text-[#fff7ed] text-glow-gold sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Six Petals That Make You Shine
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-pink-100/80 sm:text-base">
          Tap each sleeping twilight blossom to make it bloom and reveal one more reason {PERSONAL.firstName} makes the world brighter.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BLOOM_QUALITIES.map((item) => {
          const isBloomed = bloomedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                if (isBloomed) return;
                const rect = e.currentTarget.getBoundingClientRect();
                soundEngine.playBloom();
                onBloomFlower(item.id, rect.left + rect.width / 2, rect.top + 60, item.petalColor);
              }}
              className={`group flex flex-col items-center rounded-3xl border p-7 text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] ${
                isBloomed
                  ? 'border-pink-200/35 bg-white/[0.07] box-glow-soft'
                  : 'cursor-pointer border-white/12 bg-white/[0.03] hover:-translate-y-1 hover:border-pink-200/35 hover:bg-white/[0.06]'
              }`}
            >
              {/* Animated SVG Lotus Flower */}
              <div className="relative flex h-24 w-24 items-center justify-center">
                <svg viewBox="0 0 100 100" className="h-24 w-24 overflow-visible">
                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                    <ellipse
                      key={angle}
                      cx="50"
                      cy={isBloomed ? 27 : 40}
                      rx={isBloomed ? 14 : 7}
                      ry={isBloomed ? 24 : 13}
                      fill={item.petalColor}
                      opacity={isBloomed ? 0.9 : 0.48}
                      transform={`rotate(${angle} 50 50)`}
                      style={{
                        transition: 'all 520ms cubic-bezier(0.16, 1, 0.3, 1)',
                        filter: isBloomed ? `drop-shadow(0 0 10px ${item.petalColor})` : 'none',
                      }}
                    />
                  ))}
                  <circle
                    cx="50"
                    cy="50"
                    r={isBloomed ? 11 : 7}
                    fill={item.centerColor}
                    style={{ transition: 'all 420ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                </svg>
              </div>

              <h3 className="font-display mt-3 text-xl font-semibold text-[#fff7ed]">
                {isBloomed ? item.name : `Blossom ${item.id}`}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pink-100/85">
                {isBloomed ? item.note : 'Tap to unfold this glowing bloom.'}
              </p>
            </button>
          );
        })}
      </div>

      {allBloomed && (
        <div className="animate-reveal-up mt-8 rounded-2xl glass-panel-strong px-6 py-5 text-center box-glow-gold">
          <p className="font-display text-xl font-semibold text-[#fde68a]">
            The entire garden is in full bloom!
          </p>
          <p className="mt-1 text-sm text-pink-100/85">
            Only one magical door remains — the grand golden treasure chest awaits in Level 7.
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
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#f472b6] via-[#fb7185] to-[#fde68a] px-6 py-3 text-sm font-semibold text-[#1a0d2e] shadow-lg shadow-pink-500/25 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff7ed]"
        >
          Enter Level 7 – Treasure Chest
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
