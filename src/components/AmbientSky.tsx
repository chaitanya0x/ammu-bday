import React from 'react';

interface FloatingItem {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
  color: string;
}

const FLOATING_HEARTS: FloatingItem[] = [
  { id: 1, left: '7%', top: '14%', size: 24, delay: '0s', duration: '6.5s', opacity: 0.62, color: '#F472B6' },
  { id: 2, left: '16%', top: '74%', size: 20, delay: '1.2s', duration: '7.2s', opacity: 0.52, color: '#C084FC' },
  { id: 3, left: '84%', top: '18%', size: 26, delay: '0.6s', duration: '6.8s', opacity: 0.58, color: '#FB7185' },
  { id: 4, left: '90%', top: '68%', size: 22, delay: '1.8s', duration: '7.5s', opacity: 0.54, color: '#A855F7' },
  { id: 5, left: '25%', top: '22%', size: 16, delay: '2.1s', duration: '5.8s', opacity: 0.48, color: '#F472B6' },
  { id: 6, left: '76%', top: '82%', size: 18, delay: '0.9s', duration: '6.2s', opacity: 0.55, color: '#F43F5E' },
  { id: 7, left: '48%', top: '8%', size: 17, delay: '1.5s', duration: '6.9s', opacity: 0.44, color: '#C084FC' },
  { id: 8, left: '11%', top: '44%', size: 16, delay: '2.6s', duration: '7.1s', opacity: 0.48, color: '#FB7185' },
  { id: 9, left: '88%', top: '42%', size: 18, delay: '0.3s', duration: '5.9s', opacity: 0.5, color: '#F472B6' },
];

const SPARKLING_STARS: FloatingItem[] = [
  { id: 1, left: '12%', top: '24%', size: 18, delay: '0s', duration: '3.1s', opacity: 0.9, color: '#F59E0B' },
  { id: 2, left: '22%', top: '60%', size: 14, delay: '0.8s', duration: '2.8s', opacity: 0.8, color: '#EC4899' },
  { id: 3, left: '34%', top: '12%', size: 16, delay: '1.4s', duration: '3.4s', opacity: 0.85, color: '#FBBF24' },
  { id: 4, left: '66%', top: '14%', size: 17, delay: '0.4s', duration: '2.9s', opacity: 0.85, color: '#A855F7' },
  { id: 5, left: '78%', top: '31%', size: 20, delay: '1.1s', duration: '3.6s', opacity: 0.9, color: '#F59E0B' },
  { id: 6, left: '82%', top: '58%', size: 15, delay: '1.9s', duration: '3.0s', opacity: 0.8, color: '#F472B6' },
  { id: 7, left: '28%', top: '86%', size: 17, delay: '0.7s', duration: '3.2s', opacity: 0.85, color: '#FBBF24' },
  { id: 8, left: '64%', top: '85%', size: 16, delay: '1.6s', duration: '2.7s', opacity: 0.85, color: '#C084FC' },
  { id: 9, left: '4%', top: '82%', size: 14, delay: '2.2s', duration: '3.3s', opacity: 0.75, color: '#A855F7' },
  { id: 10, left: '94%', top: '12%', size: 16, delay: '0.5s', duration: '3.5s', opacity: 0.85, color: '#FBBF24' },
];

export const AmbientSky: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft radial pastel glow blooms */}
      <div
        className="absolute -top-28 -left-24 h-96 w-96 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,182,217,0.48) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(216,180,254,0.45) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(251,207,232,0.5) 0%, transparent 70%)' }}
      />

      {/* Floating animated hearts */}
      {FLOATING_HEARTS.map((heart) => (
        <svg
          key={`heart-${heart.id}`}
          viewBox="0 0 24 24"
          width={heart.size}
          height={heart.size}
          className="animate-float-slow absolute"
          style={{
            left: heart.left,
            top: heart.top,
            opacity: heart.opacity,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            filter: 'drop-shadow(0 4px 10px rgba(236, 72, 153, 0.22))',
          }}
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={heart.color}
          />
        </svg>
      ))}

      {/* Tiny sparkling stars */}
      {SPARKLING_STARS.map((star) => (
        <svg
          key={`star-${star.id}`}
          viewBox="0 0 24 24"
          width={star.size}
          height={star.size}
          className="animate-twinkle absolute"
          style={{
            left: star.left,
            top: star.top,
            opacity: star.opacity,
            animationDelay: star.delay,
            animationDuration: star.duration,
            filter: 'drop-shadow(0 0 6px rgba(253, 224, 71, 0.65))',
          }}
        >
          <path
            d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
            fill={star.color}
          />
        </svg>
      ))}
    </div>
  );
};
