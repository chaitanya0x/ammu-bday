import React, { useEffect, useRef } from 'react';
import {
  ConfettiParticle,
  PetalParticle,
  StarParticle,
  createConfettiBurst,
  createPetalParticle,
  createStarParticle,
} from '../utils/surpriseLogic';

interface CelebrationCanvasProps {
  active: boolean;
  burstTrigger: number;
}

export const CelebrationCanvas: React.FC<CelebrationCanvasProps> = ({ active, burstTrigger }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const confettiRef = useRef<ConfettiParticle[]>([]);

  useEffect(() => {
    if (!active || burstTrigger === 0) return;
    const width = window.innerWidth || 1200;
    const height = window.innerHeight || 800;
    const centerBurst = createConfettiBurst(width * 0.5, height * 0.42, 75);
    const leftBurst = createConfettiBurst(width * 0.22, height * 0.55, 40);
    const rightBurst = createConfettiBurst(width * 0.78, height * 0.55, 40);
    confettiRef.current.push(...centerBurst, ...leftBurst, ...rightBurst);
  }, [active, burstTrigger]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const petals: PetalParticle[] = Array.from({ length: 28 }, () =>
      createPetalParticle(width, height, false),
    );
    const stars: StarParticle[] = Array.from({ length: 34 }, () =>
      createStarParticle(width, height),
    );

    const drawHeart = (x: number, y: number, size: number, rotation: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.1, s * 0.6, 0, s * 1.2);
      ctx.bezierCurveTo(s * 1.1, s * 0.6, s, -s * 0.5, 0, s * 0.4);
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (p: PetalParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.6);
      ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.3, p.size * 0.6, p.size * 0.6, 0, p.size * 0.75);
      ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.6, -p.size * 0.7, -p.size * 0.3, 0, -p.size * 0.6);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Glowing twinkling stars
      for (const star of stars) {
        star.phase += star.speed;
        const glowAlpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(star.phase));
        ctx.save();
        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = star.color;
        ctx.shadowColor = star.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Falling pink flower petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.swayOffset += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayOffset) * 0.7;
        p.y += p.vy;
        p.rotation += p.vr;
        drawPetal(p);
        if (p.y > height + 30) {
          petals[i] = createPetalParticle(width, height, true);
        }
      }

      // Confetti bursts
      const nextConfetti: ConfettiParticle[] = [];
      for (const c of confettiRef.current) {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.22; // gentle gravity
        c.vx *= 0.985;
        c.rotation += c.vr;
        c.opacity -= 0.0065;

        if (c.opacity > 0.02 && c.y < height + 40) {
          if (c.shape === 'heart') {
            drawHeart(c.x, c.y, c.width, c.rotation, c.color, c.opacity);
          } else if (c.shape === 'dot') {
            ctx.save();
            ctx.globalAlpha = c.opacity;
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.width * 0.42, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation);
            ctx.globalAlpha = c.opacity;
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
            ctx.restore();
          }
          nextConfetti.push(c);
        }
      }
      confettiRef.current = nextConfetti;

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="celebration-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
};
