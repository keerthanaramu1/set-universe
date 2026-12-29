import React from 'react';

const ITEMS = [
  { text: '{ }', top: '12%', left: '5%', size: '2.2rem', delay: '0s' },
  { text: '∈', top: '26%', left: '92%', size: '2rem', delay: '1.2s' },
  { text: '∪', top: '55%', left: '4%', size: '2.3rem', delay: '2.1s' },
  { text: '∩', top: '76%', left: '94%', size: '2.2rem', delay: '0.8s' },
  { text: '⊆', top: '86%', left: '12%', size: '1.9rem', delay: '1.7s' },
  { text: '∅', top: '40%', left: '95%', size: '2rem', delay: '3s' },
  { text: '∉', top: '68%', left: '8%', size: '1.7rem', delay: '2.6s' },
  { text: '★', top: '18%', left: '82%', size: '1.25rem', delay: '0.4s', star: true },
  { text: '✦', top: '34%', left: '11%', size: '1.1rem', delay: '1.5s', star: true },
  { text: '★', top: '64%', left: '89%', size: '1.15rem', delay: '2.2s', star: true },
  { text: '✦', top: '82%', left: '82%', size: '1.2rem', delay: '0.9s', star: true },
];

export default function FloatingParticles() {
  return (
    <div className="floating-layer" aria-hidden="true">
      {ITEMS.map((item, idx) => (
        <span
          key={idx}
          className={item.star ? 'float-item float-star' : 'float-item'}
          style={{
            top: item.top,
            left: item.left,
            fontSize: item.size,
            animationDelay: item.delay,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}

