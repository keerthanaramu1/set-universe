import React from 'react';
import { Lock, CheckCircle2, Sparkles, Star, ArrowRight } from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';
import { sound } from '../utils/sound.js';

export default function WorldCard({ world, onOpenWorld, mode = 'learn' }) {
  const { isWorldUnlocked, isWorldCompleted, state } = useGame();
  const unlocked = isWorldUnlocked(world.id);
  const completed = isWorldCompleted(world.id);
  const wp = state.worldProgress[world.id] || { starsEarned: 0, completedSteps: [] };

  const handleClick = () => {
    sound.click();
    if (!unlocked) return;
    onOpenWorld(world.id, mode);
  };

  return (
    <article className={`world-card ${!unlocked ? 'locked' : ''}`}>
      <div className="world-card-banner" style={{ background: world.theme.gradient }}>
        <div className="world-card-top">
          <span className="world-num-pill">World {world.id}</span>
          {completed ? (
            <span className="world-status-pill completed">
              <CheckCircle2 size={14} aria-hidden="true" /> Completed
            </span>
          ) : unlocked ? (
            <span className="world-status-pill">
              <Sparkles size={14} aria-hidden="true" /> Unlocked
            </span>
          ) : (
            <span className="world-status-pill locked">
              <Lock size={13} aria-hidden="true" /> Locked
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
          <span className="world-icon-float" aria-hidden="true">{world.icon}</span>
          <div style={{ display: 'flex', gap: '3px' }} aria-label={`${wp.starsEarned || 0} of 3 stars earned`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                size={18}
                fill={n <= (wp.starsEarned || 0) ? '#FFD65A' : 'rgba(255,255,255,0.28)'}
                color={n <= (wp.starsEarned || 0) ? '#9E6800' : 'rgba(255,255,255,0.7)'}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="world-card-body">
        <div className="world-card-topic">{world.topic}</div>
        <h3 className="world-card-title">{world.name}</h3>
        <p className="world-card-desc">{world.summary}</p>
        <div className="world-card-meta">
          <span>{world.rewardIcon} {world.rewardName}</span>
          <span style={{ color: unlocked ? '#7545D9' : '#8A80A4' }}>
            {completed ? 'Replay' : unlocked ? 'Start' : `Finish W${world.id - 1}`}
          </span>
        </div>
        <button
          className={`btn btn-sm ${completed ? 'btn-success' : unlocked ? 'btn-primary' : 'btn-secondary'}`}
          disabled={!unlocked}
          onClick={handleClick}
          style={{ width: '100%', marginTop: '4px' }}
        >
          {completed ? (
            <>
              <span>Explore Again</span> <ArrowRight size={15} />
            </>
          ) : unlocked ? (
            <>
              <span>Enter World {world.id}</span> <ArrowRight size={15} />
            </>
          ) : (
            <>
              <Lock size={14} /> <span>Complete World {world.id - 1}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

