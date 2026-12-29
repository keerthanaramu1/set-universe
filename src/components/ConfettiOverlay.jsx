import React, { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext.jsx';

const COLORS = ['#FFD65A', '#7545D9', '#55C9F3', '#42D6C1', '#FF819B', '#FFA64D', '#56C785'];

export default function ConfettiOverlay() {
  const { confettiTrigger } = useGame();
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (confettiTrigger === 0) return;
    const batch = Array.from({ length: 42 }).map((_, i) => ({
      id: `${confettiTrigger}-${i}`,
      left: `${Math.random() * 98}%`,
      color: COLORS[i % COLORS.length],
      duration: `${2.2 + Math.random() * 1.8}s`,
      delay: `${Math.random() * 0.45}s`,
      size: 8 + Math.round(Math.random() * 8),
    }));
    setPieces(batch);
    const t = window.setTimeout(() => setPieces([]), 4500);
    return () => window.clearTimeout(t);
  }, [confettiTrigger]);

  if (pieces.length === 0) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
            backgroundColor: p.color,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

