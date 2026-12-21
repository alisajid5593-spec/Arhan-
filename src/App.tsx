/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useMemo, useRef, useState } from 'react';
import { ButterfliesLayer } from './components/ButterfliesLayer';
import { EffectsCanvas, EffectsCanvasHandle } from './components/EffectsCanvas';
import { TopNav } from './components/TopNav';
import { Level1Welcome } from './components/levels/Level1Welcome';
import { Level2Lanterns } from './components/levels/Level2Lanterns';
import { Level3Cake } from './components/levels/Level3Cake';
import { Level4Butterflies } from './components/levels/Level4Butterflies';
import { Level5Constellation } from './components/levels/Level5Constellation';
import { Level6Garden } from './components/levels/Level6Garden';
import { Level7Treasure } from './components/levels/Level7Treasure';
import {
  BLOOM_QUALITIES,
  CONSTELLATION_STARS,
  GIFT_WISHES,
  LANTERN_WISHES,
  PERSONAL,
  STAR_MESSAGES,
  StarMessage,
} from './data/birthdayData';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const effectsRef = useRef<EffectsCanvasHandle | null>(null);

  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [openedGiftIds, setOpenedGiftIds] = useState<number[]>([]);
  const [releasedLanternIds, setReleasedLanternIds] = useState<number[]>([]);
  const [extinguishedCandleIds, setExtinguishedCandleIds] = useState<number[]>([]);
  const [secretWish, setSecretWish] = useState<string>('');
  const [collectedStarIds, setCollectedStarIds] = useState<number[]>([]);
  const [connectedStarsCount, setConnectedStarsCount] = useState<number>(0);
  const [bloomedFlowerIds, setBloomedFlowerIds] = useState<number[]>([]);
  const [chestOpened, setChestOpened] = useState<boolean>(false);

  const completedLevels = useMemo(() => {
    const done: number[] = [];
    if (openedGiftIds.length === GIFT_WISHES.length) done.push(1);
    if (releasedLanternIds.length === LANTERN_WISHES.length) done.push(2);
    if (extinguishedCandleIds.length === PERSONAL.age) done.push(3);
    if (collectedStarIds.length === STAR_MESSAGES.length) done.push(4);
    if (connectedStarsCount >= CONSTELLATION_STARS.length) done.push(5);
    if (bloomedFlowerIds.length === BLOOM_QUALITIES.length) done.push(6);
    if (chestOpened) done.push(7);
    return done;
  }, [
    openedGiftIds.length,
    releasedLanternIds.length,
    extinguishedCandleIds.length,
    collectedStarIds.length,
    connectedStarsCount,
    bloomedFlowerIds.length,
    chestOpened,
  ]);

  const goToLevel = useCallback((level: number) => {
    const clamped = Math.max(1, Math.min(7, level));
    setCurrentLevel(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleOpenGift = useCallback((id: number, x: number, y: number, color: string) => {
    setOpenedGiftIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    effectsRef.current?.burstSparkles(x, y, color, 28);
  }, []);

  const handleReleaseLantern = useCallback((id: number, x: number, y: number, tint: string) => {
    setReleasedLanternIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === LANTERN_WISHES.length) {
        effectsRef.current?.burstConfetti(70);
      }
      return next;
    });
    effectsRef.current?.burstSparkles(x, y, tint, 26);
  }, []);

  const handleExtinguishCandle = useCallback((id: number, x: number, y: number) => {
    setExtinguishedCandleIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === PERSONAL.age) {
        effectsRef.current?.burstConfetti(90);
        effectsRef.current?.launchFirework();
      }
      return next;
    });
    effectsRef.current?.burstSparkles(x, y, '#fde68a', 18);
  }, []);

  const handleExtinguishAllCandles = useCallback(() => {
    setExtinguishedCandleIds(Array.from({ length: PERSONAL.age }, (_, i) => i + 1));
    effectsRef.current?.burstConfetti(95);
    effectsRef.current?.launchFirework();
  }, []);

  const handleCollectStar = useCallback((star: StarMessage, x: number, y: number) => {
    setCollectedStarIds((prev) => {
      if (prev.includes(star.id)) return prev;
      const next = [...prev, star.id];
      if (next.length === STAR_MESSAGES.length) {
        effectsRef.current?.launchFireworkShow(3);
        effectsRef.current?.burstConfetti(90);
      }
      return next;
    });
    effectsRef.current?.burstSparkles(x, y, star.color, 34);
  }, []);

  const handleConnectConstellation = useCallback((x: number, y: number) => {
    setConnectedStarsCount((prev) => {
      const next = Math.min(CONSTELLATION_STARS.length, prev + 1);
      if (next === CONSTELLATION_STARS.length) {
        effectsRef.current?.burstSparkles(x, y, '#fde68a', 42);
        effectsRef.current?.launchFirework();
      } else {
        effectsRef.current?.burstSparkles(x, y, '#f9a8d4', 24);
      }
      return next;
    });
  }, []);

  const handleBloomFlower = useCallback((id: number, x: number, y: number, color: string) => {
    setBloomedFlowerIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === BLOOM_QUALITIES.length) {
        effectsRef.current?.burstConfetti(80);
      }
      return next;
    });
    effectsRef.current?.burstSparkles(x, y, color, 26);
  }, []);

  const handleOpenChest = useCallback(() => {
    setChestOpened(true);
    effectsRef.current?.launchFireworkShow(6);
    effectsRef.current?.burstConfetti(150);
    effectsRef.current?.releaseBalloons(14);
  }, []);

  const handleTriggerFireworks = useCallback(() => {
    effectsRef.current?.launchFireworkShow(5);
  }, []);

  const handleTriggerConfetti = useCallback(() => {
    effectsRef.current?.burstConfetti(130);
    effectsRef.current?.releaseBalloons(10);
  }, []);

  const handleCardSparkle = useCallback((x: number, y: number, color: string) => {
    effectsRef.current?.burstSparkles(x, y, color, 22);
  }, []);

  const handleButterflyTap = useCallback((x: number, y: number, color: string) => {
    soundEngine.playSparkle();
    effectsRef.current?.burstSparkles(x, y, color, 20);
  }, []);

  const handleRestartAdventure = useCallback(() => {
    setOpenedGiftIds([]);
    setReleasedLanternIds([]);
    setExtinguishedCandleIds([]);
    setSecretWish('');
    setCollectedStarIds([]);
    setConnectedStarsCount(0);
    setBloomedFlowerIds([]);
    setChestOpened(false);
    goToLevel(1);
    soundEngine.playLevelChime();
  }, [goToLevel]);

  const butterflyCount = currentLevel === 4 ? 10 : currentLevel === 7 && chestOpened ? 11 : currentLevel === 1 ? 6 : 4;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Live Twinkling Stars, Stardust, Balloons, Hearts, Confetti & Fireworks Canvas */}
      <EffectsCanvas
        ref={effectsRef}
        celebrationMode={currentLevel === 7 && chestOpened}
        intenseStars={currentLevel === 4 || currentLevel === 5}
        showAmbientBalloons={currentLevel === 1}
        onFireworkPop={() => soundEngine.playFireworkPop()}
      />

      {/* Fluttering Colorful Butterflies */}
      <ButterfliesLayer
        count={butterflyCount}
        interactive={currentLevel === 4 || currentLevel === 1 || (currentLevel === 7 && chestOpened)}
        onTapButterfly={handleButterflyTap}
      />

      {/* Top Navigation */}
      <TopNav
        currentLevel={currentLevel}
        completedLevels={completedLevels}
        soundEnabled={soundEnabled}
        onSelectLevel={goToLevel}
        onToggleSound={handleToggleSound}
      />

      {/* Active Level Stage */}
      <main className="relative z-30">
        {currentLevel === 1 && (
          <Level1Welcome
            openedGiftIds={openedGiftIds}
            onOpenGift={handleOpenGift}
            onNextLevel={() => goToLevel(2)}
            onJumpToLevel={goToLevel}
          />
        )}
        {currentLevel === 2 && (
          <Level2Lanterns
            releasedIds={releasedLanternIds}
            onReleaseLantern={handleReleaseLantern}
            onPrevLevel={() => goToLevel(1)}
            onNextLevel={() => goToLevel(3)}
          />
        )}
        {currentLevel === 3 && (
          <Level3Cake
            extinguishedIds={extinguishedCandleIds}
            secretWish={secretWish}
            onExtinguishCandle={handleExtinguishCandle}
            onExtinguishAll={handleExtinguishAllCandles}
            onRelightAll={() => setExtinguishedCandleIds([])}
            onChangeWish={setSecretWish}
            onPrevLevel={() => goToLevel(2)}
            onNextLevel={() => goToLevel(4)}
          />
        )}
        {currentLevel === 4 && (
          <Level4Butterflies
            collectedStarIds={collectedStarIds}
            onCollectStar={handleCollectStar}
            onPrevLevel={() => goToLevel(3)}
            onNextLevel={() => goToLevel(5)}
          />
        )}
        {currentLevel === 5 && (
          <Level5Constellation
            connectedCount={connectedStarsCount}
            onConnectNext={handleConnectConstellation}
            onPrevLevel={() => goToLevel(4)}
            onNextLevel={() => goToLevel(6)}
          />
        )}
        {currentLevel === 6 && (
          <Level6Garden
            bloomedIds={bloomedFlowerIds}
            onBloomFlower={handleBloomFlower}
            onPrevLevel={() => goToLevel(5)}
            onNextLevel={() => goToLevel(7)}
          />
        )}
        {currentLevel === 7 && (
          <Level7Treasure
            chestOpened={chestOpened}
            onOpenChest={handleOpenChest}
            onTriggerFireworks={handleTriggerFireworks}
            onTriggerConfetti={handleTriggerConfetti}
            onCardSparkle={handleCardSparkle}
            onPrevLevel={() => goToLevel(6)}
            onRestartAdventure={handleRestartAdventure}
          />
        )}
      </main>
    </div>
  );
}
