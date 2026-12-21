import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface EffectsCanvasHandle {
  burstSparkles: (x: number, y: number, color?: string, count?: number) => void;
  burstConfetti: (count?: number) => void;
  launchFirework: (x?: number, y?: number) => void;
  launchFireworkShow: (waves?: number) => void;
  releaseBalloons: (count?: number) => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

interface Dust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
  gravity: number;
  trail: { x: number; y: number }[];
}

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  vRot: number;
  color: string;
  life: number;
  maxLife: number;
  swayPhase: number;
}

interface Balloon {
  x: number;
  y: number;
  r: number;
  vy: number;
  swayPhase: number;
  swayAmp: number;
  color: string;
  highlight: string;
}

interface Heart {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  color: string;
}

interface EffectsCanvasProps {
  celebrationMode: boolean;
  intenseStars?: boolean;
  showAmbientBalloons?: boolean;
  onFireworkPop?: () => void;
}

const PALETTE = ['#fde68a', '#f9a8d4', '#f472b6', '#d8b4fe', '#fdba74', '#bae6fd', '#fda4af'];
const BALLOON_COLORS = [
  { fill: 'rgba(244, 114, 182, 0.78)', hi: 'rgba(253, 242, 248, 0.75)' },
  { fill: 'rgba(196, 181, 253, 0.78)', hi: 'rgba(245, 243, 255, 0.75)' },
  { fill: 'rgba(253, 230, 138, 0.78)', hi: 'rgba(254, 252, 232, 0.8)' },
  { fill: 'rgba(251, 113, 133, 0.78)', hi: 'rgba(255, 241, 242, 0.75)' },
  { fill: 'rgba(253, 186, 116, 0.76)', hi: 'rgba(255, 247, 237, 0.75)' },
];

export const EffectsCanvas = forwardRef<EffectsCanvasHandle, EffectsCanvasProps>(
  function EffectsCanvas(
    { celebrationMode, intenseStars = false, showAmbientBalloons = false, onFireworkPop },
    ref
  ) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const propsRef = useRef({ celebrationMode, intenseStars, showAmbientBalloons, onFireworkPop });
    propsRef.current = { celebrationMode, intenseStars, showAmbientBalloons, onFireworkPop };

    const stateRef = useRef<{
      stars: Star[];
      dust: Dust[];
      sparks: Spark[];
      confetti: Confetti[];
      balloons: Balloon[];
      hearts: Heart[];
      timers: number[];
      width: number;
      height: number;
    }>({
      stars: [],
      dust: [],
      sparks: [],
      confetti: [],
      balloons: [],
      hearts: [],
      timers: [],
      width: 1280,
      height: 720,
    });

    const addSparkBurst = (x: number, y: number, color: string, count: number, speedMult = 1) => {
      const s = stateRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = (1.5 + Math.random() * 4.2) * speedMult;
        const maxLife = 36 + Math.random() * 34;
        s.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 2.5,
          life: maxLife,
          maxLife,
          color: Math.random() > 0.35 ? color : PALETTE[Math.floor(Math.random() * PALETTE.length)],
          gravity: 0.045 * speedMult,
          trail: [],
        });
      }
    };

    const addConfetti = (count = 110) => {
      const s = stateRef.current;
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 1.1;
        const fromLeft = i % 2 === 0;
        const x = fromLeft ? s.width * (0.12 + Math.random() * 0.3) : s.width * (0.58 + Math.random() * 0.3);
        const y = s.height * (0.1 + Math.random() * 0.25);
        const maxLife = 150 + Math.random() * 110;
        s.confetti.push({
          x,
          y,
          vx: (fromLeft ? 1 : -1) * (1.2 + Math.random() * 3.8) + spread * 2,
          vy: -3.2 - Math.random() * 4.2,
          w: 6 + Math.random() * 5,
          h: 3.5 + Math.random() * 4,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          life: maxLife,
          maxLife,
          swayPhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const addFirework = (customX?: number, customY?: number) => {
      const s = stateRef.current;
      const x = customX ?? s.width * (0.14 + Math.random() * 0.72);
      const y = customY ?? s.height * (0.14 + Math.random() * 0.38);
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      addSparkBurst(x, y, color, 46, 1.35);
      addSparkBurst(x, y, '#fef9c3', 18, 0.72);
      propsRef.current.onFireworkPop?.();
    };

    const addBalloons = (count = 10) => {
      const s = stateRef.current;
      for (let i = 0; i < count; i++) {
        const swatch = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
        s.balloons.push({
          x: s.width * (0.06 + Math.random() * 0.88),
          y: s.height + 50 + Math.random() * 180,
          r: 18 + Math.random() * 13,
          vy: 0.65 + Math.random() * 0.75,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 0.35 + Math.random() * 0.55,
          color: swatch.fill,
          highlight: swatch.hi,
        });
      }
    };

    useImperativeHandle(ref, () => ({
      burstSparkles: (x: number, y: number, color = '#fde68a', count = 24) => {
        addSparkBurst(x, y, color, count, 0.95);
      },
      burstConfetti: (count = 110) => {
        addConfetti(count);
      },
      launchFirework: (x?: number, y?: number) => {
        addFirework(x, y);
      },
      launchFireworkShow: (waves = 6) => {
        for (let i = 0; i < waves; i++) {
          const t = window.setTimeout(() => {
            addFirework();
            if (i % 2 === 0) addFirework();
          }, i * 480);
          stateRef.current.timers.push(t);
        }
      },
      releaseBalloons: (count = 12) => {
        addBalloons(count);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const s = stateRef.current;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        s.width = window.innerWidth;
        s.height = window.innerHeight;
        canvas.width = Math.floor(s.width * dpr);
        canvas.height = Math.floor(s.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const starCount = Math.min(130, Math.floor((s.width * s.height) / 11000));
        s.stars = Array.from({ length: starCount }, () => ({
          x: Math.random() * s.width,
          y: Math.random() * s.height,
          r: 0.7 + Math.random() * 1.9,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.022,
          color: Math.random() > 0.35 ? '#fffbeb' : Math.random() > 0.5 ? '#fbcfe8' : '#ddd6fe',
        }));

        s.dust = Array.from({ length: 34 }, () => ({
          x: Math.random() * s.width,
          y: Math.random() * s.height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.15 - Math.random() * 0.32,
          r: 1 + Math.random() * 2.2,
          alpha: 0.22 + Math.random() * 0.45,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        }));

        s.hearts = Array.from({ length: 10 }, () => ({
          x: Math.random() * s.width,
          y: Math.random() * s.height,
          size: 7 + Math.random() * 8,
          vy: 0.35 + Math.random() * 0.45,
          vx: (Math.random() - 0.5) * 0.2,
          alpha: 0.16 + Math.random() * 0.26,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() > 0.45 ? '#f9a8d4' : '#fda4af',
        }));
      };

      resize();
      window.addEventListener('resize', resize);

      let frameId = 0;
      let tick = 0;

      const drawHeart = (x: number, y: number, size: number, color: string, alpha: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        const top = size * 0.3;
        ctx.moveTo(0, top);
        ctx.bezierCurveTo(0, 0, -size, 0, -size, top);
        ctx.bezierCurveTo(-size, size * 0.72, 0, size * 1.08, 0, size * 1.28);
        ctx.bezierCurveTo(0, size * 1.08, size, size * 0.72, size, top);
        ctx.bezierCurveTo(size, 0, 0, 0, 0, top);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const loop = () => {
        tick++;
        ctx.clearRect(0, 0, s.width, s.height);

        const starBoost = propsRef.current.intenseStars ? 1.35 : 1;

        // 1. Twinkling stars
        for (const st of s.stars) {
          st.phase += st.speed;
          const twinkle = 0.42 + 0.58 * Math.sin(st.phase);
          ctx.globalAlpha = Math.min(1, twinkle * starBoost);
          ctx.fillStyle = st.color;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r * (0.8 + twinkle * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (!reducedMotion) {
          // 2. Floating golden/rose stardust
          for (const d of s.dust) {
            d.x += d.vx;
            d.y += d.vy;
            if (d.y < -12) {
              d.y = s.height + 10;
              d.x = Math.random() * s.width;
            }
            if (d.x < -10) d.x = s.width + 10;
            if (d.x > s.width + 10) d.x = -10;
            ctx.globalAlpha = d.alpha * (0.7 + 0.3 * Math.sin(tick * 0.03 + d.x));
            ctx.fillStyle = d.color;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
          }

          // 3. Soft ambient hearts (more visible in celebrationMode)
          const heartCount = propsRef.current.celebrationMode ? s.hearts.length : 5;
          for (let i = 0; i < heartCount; i++) {
            const h = s.hearts[i];
            h.phase += 0.02;
            h.y -= h.vy;
            h.x += Math.sin(h.phase) * 0.35 + h.vx;
            if (h.y < -28) {
              h.y = s.height + 24;
              h.x = Math.random() * s.width;
            }
            drawHeart(
              h.x,
              h.y,
              h.size,
              h.color,
              propsRef.current.celebrationMode ? h.alpha * 1.35 : h.alpha * 0.65
            );
          }

          // 4. Periodic celebratory fireworks when celebration mode is active
          if (propsRef.current.celebrationMode && tick % 115 === 0) {
            addFirework();
          }

          // 5. Ambient balloons when enabled
          if ((propsRef.current.celebrationMode || propsRef.current.showAmbientBalloons) && s.balloons.length < 10 && tick % 160 === 0) {
            addBalloons(2);
          }

          // Render rising balloons
          for (let i = s.balloons.length - 1; i >= 0; i--) {
            const b = s.balloons[i];
            b.swayPhase += 0.018;
            b.y -= b.vy;
            b.x += Math.sin(b.swayPhase) * b.swayAmp;

            // String
            ctx.save();
            ctx.globalAlpha = 0.42;
            ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(b.x, b.y + b.r * 1.15);
            ctx.quadraticCurveTo(
              b.x + Math.sin(b.swayPhase) * 8,
              b.y + b.r * 1.8,
              b.x - Math.sin(b.swayPhase) * 5,
              b.y + b.r * 2.7
            );
            ctx.stroke();

            // Balloon body
            ctx.globalAlpha = 0.85;
            ctx.fillStyle = b.color;
            ctx.beginPath();
            ctx.ellipse(b.x, b.y, b.r * 0.86, b.r * 1.08, 0, 0, Math.PI * 2);
            ctx.fill();

            // Soft specular shine
            ctx.fillStyle = b.highlight;
            ctx.beginPath();
            ctx.ellipse(b.x - b.r * 0.28, b.y - b.r * 0.34, b.r * 0.2, b.r * 0.34, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (b.y < -120) {
              s.balloons.splice(i, 1);
            }
          }

          // 6. Sparkle & firework particles with fading comet trails
          for (let i = s.sparks.length - 1; i >= 0; i--) {
            const sp = s.sparks[i];
            sp.trail.push({ x: sp.x, y: sp.y });
            if (sp.trail.length > 5) sp.trail.shift();

            sp.vx *= 0.98;
            sp.vy *= 0.98;
            sp.vy += sp.gravity;
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.life--;

            const ratio = Math.max(0, sp.life / sp.maxLife);
            if (sp.trail.length > 1) {
              ctx.save();
              ctx.globalAlpha = ratio * 0.45;
              ctx.strokeStyle = sp.color;
              ctx.lineWidth = sp.r * 0.9;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
              for (let j = 1; j < sp.trail.length; j++) {
                ctx.lineTo(sp.trail[j].x, sp.trail[j].y);
              }
              ctx.stroke();
              ctx.restore();
            }

            ctx.save();
            ctx.globalAlpha = ratio;
            ctx.fillStyle = sp.color;
            ctx.shadowColor = sp.color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.r * (0.4 + ratio * 0.6), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (sp.life <= 0) {
              s.sparks.splice(i, 1);
            }
          }

          // 7. Confetti ribbons
          for (let i = s.confetti.length - 1; i >= 0; i--) {
            const c = s.confetti[i];
            c.swayPhase += 0.08;
            c.vx *= 0.99;
            c.vy += 0.08;
            c.x += c.vx + Math.sin(c.swayPhase) * 0.6;
            c.y += c.vy;
            c.rotation += c.vRot;
            c.life--;

            const ratio = Math.max(0, Math.min(1, c.life / 40));
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation);
            ctx.globalAlpha = ratio * 0.95;
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            ctx.restore();

            if (c.life <= 0 || c.y > s.height + 40) {
              s.confetti.splice(i, 1);
            }
          }
        }

        ctx.globalAlpha = 1;
        frameId = window.requestAnimationFrame(loop);
      };

      frameId = window.requestAnimationFrame(loop);

      return () => {
        window.cancelAnimationFrame(frameId);
        window.removeEventListener('resize', resize);
        s.timers.forEach((t) => window.clearTimeout(t));
        s.timers = [];
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />
    );
  }
);
