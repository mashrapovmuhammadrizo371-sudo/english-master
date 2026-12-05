import React from 'react';
import './snowfall.css';

const flakes = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: (i * 37 + 11) % 100,
  delay: -((i * 13) % 24),
  duration: 15 + ((i * 7) % 13),
  size: 9 + ((i * 5) % 10),
  drift: ((i * 17) % 70) - 35,
  opacity: 0.22 + ((i * 3) % 5) * 0.09,
}));

export default function Snowfall() {
  return (
    <div className="snowfall-layer" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          className="snowfall-flake"
          key={flake.id}
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            fontSize: `${flake.size}px`,
            '--snow-drift': `${flake.drift}px`,
            '--snow-opacity': flake.opacity,
          }}
        >❄</span>
      ))}
    </div>
  );
}
