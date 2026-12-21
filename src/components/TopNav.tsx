import { Volume2, VolumeX } from 'lucide-react';
import { LEVELS, PERSONAL } from '../data/birthdayData';

interface TopNavProps {
  currentLevel: number;
  completedLevels: number[];
  soundEnabled: boolean;
  onSelectLevel: (level: number) => void;
  onToggleSound: () => void;
}

export function TopNav({
  currentLevel,
  completedLevels,
  soundEnabled,
  onSelectLevel,
  onToggleSound,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-pink-200/15 bg-[#0d081c]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectLevel(1)}
          className="font-display shrink-0 cursor-pointer whitespace-nowrap text-lg font-semibold tracking-tight text-[#fff7ed] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
        >
          {PERSONAL.firstName} at {PERSONAL.age}
        </button>

        {/* Zone 2: Clean Single-Line Level Navigation */}
        <nav
          aria-label="Adventure chapters"
          className="flex min-w-0 items-center gap-1 overflow-x-auto py-1 sm:gap-2"
        >
          {LEVELS.map((lvl) => {
            const isActive = currentLevel === lvl.id;
            const isDone = completedLevels.includes(lvl.id);
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onSelectLevel(lvl.id)}
                title={lvl.fullTitle}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a] sm:px-3 ${
                  isActive
                    ? 'bg-pink-300/20 text-[#fff7ed]'
                    : isDone
                    ? 'text-[#fde68a]/90 hover:bg-white/10 hover:text-[#fff7ed]'
                    : 'text-pink-100/65 hover:bg-white/8 hover:text-[#fff7ed]'
                }`}
              >
                <span className="hidden md:inline">{lvl.label}</span>
                <span className="md:hidden">{lvl.id}</span>
                {isActive && (
                  <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#f472b6] to-[#fde68a]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Utility Control */}
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className="flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-pink-200/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#fdf2f8] transition-colors duration-200 hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
        >
          {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#fde68a]" /> : <VolumeX className="h-3.5 w-3.5 text-pink-200/60" />}
          <span className="hidden sm:inline">{soundEnabled ? 'Sound on' : 'Sound off'}</span>
        </button>
      </div>
    </header>
  );
}
