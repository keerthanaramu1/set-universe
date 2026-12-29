import React from 'react';
import { Trophy, CheckCircle2, Lock } from 'lucide-react';
import { BADGES } from '../data/rewards.js';
import { useGame } from '../context/GameContext.jsx';

export default function AchievementsPage() {
  const { state } = useGame();
  const pct = Math.round((state.earnedBadges.length / BADGES.length) * 100);

  return (
    <div>
      <div className="section-header" style={{ textAlign: 'left', marginLeft: 0 }}>
        <span className="section-badge">
          <Trophy size={14} /> Hall of Achievements
        </span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}>Your Badges & Milestones</h1>
        <p style={{ marginTop: '6px' }}>
          Unlocked <strong>{state.earnedBadges.length}</strong> of <strong>{BADGES.length}</strong> badges ({pct}%)!
        </p>
      </div>

      <div className="card" style={{ marginBottom: '22px' }}>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="grid-3">
        {BADGES.map((b) => {
          const unlocked = state.earnedBadges.includes(b.id);
          return (
            <div
              key={b.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '8px',
                borderColor: unlocked ? '#56C785' : '#DDD6FE',
                background: unlocked ? 'linear-gradient(180deg, #FFFFFF 0%, #E8FBF0 100%)' : '#F8F6FC',
                opacity: unlocked ? 1 : 0.78,
              }}
            >
              <div style={{ fontSize: '2.8rem', filter: unlocked ? 'none' : 'grayscale(1) opacity(0.5)' }} aria-hidden="true">
                {b.icon}
              </div>
              <h3 style={{ fontSize: '1.18rem' }}>{b.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#5C5477' }}>{b.description}</p>
              <span className={`world-status-pill ${unlocked ? 'completed' : 'locked'}`} style={{ marginTop: '4px' }}>
                {unlocked ? (
                  <>
                    <CheckCircle2 size={14} /> Unlocked
                  </>
                ) : (
                  <>
                    <Lock size={13} /> Locked
                  </>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

