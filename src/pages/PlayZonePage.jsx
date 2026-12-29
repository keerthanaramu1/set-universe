import React from 'react';
import { Gamepad2, Lock, Play, CheckCircle2 } from 'lucide-react';
import { WORLDS } from '../data/worlds.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';
import { sound } from '../utils/sound.js';

export default function PlayZonePage({ onOpenWorld }) {
  const { isWorldUnlocked, isWorldCompleted, state } = useGame();

  return (
    <div>
      <div className="section-header" style={{ textAlign: 'left', marginLeft: 0 }}>
        <span className="section-badge">
          <Gamepad2 size={14} /> Arcade & Mini-Games
        </span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}>SET UNIVERSE Play Zone</h1>
        <p style={{ marginTop: '6px' }}>
          Launch any unlocked world&apos;s mini-game! Remember: every world teaches the concept first
          before unlocking its game.
        </p>
      </div>

      <div className="worlds-grid" style={{ marginBottom: '24px' }}>
        {WORLDS.map((w) => {
          const unlocked = isWorldUnlocked(w.id);
          const completed = isWorldCompleted(w.id);
          const wp = state.worldProgress[w.id] || { completedSteps: [], bestScore: 0 };
          const gameReady = completed || wp.completedSteps.includes('check');

          return (
            <div key={w.id} className={`world-card ${!unlocked ? 'locked' : ''}`}>
              <div className="world-card-banner" style={{ background: w.theme.gradient, minHeight: '96px' }}>
                <div className="world-card-top">
                  <span className="world-num-pill">Game {w.id}</span>
                  {completed ? (
                    <span className="world-status-pill completed">
                      <CheckCircle2 size={13} /> Best {wp.bestScore}%
                    </span>
                  ) : !unlocked ? (
                    <span className="world-status-pill locked">
                      <Lock size={13} /> Locked
                    </span>
                  ) : (
                    <span className="world-status-pill">{gameReady ? '🎮 Ready' : '📖 Learn First'}</span>
                  )}
                </div>
                <div style={{ fontSize: '2.1rem', marginTop: '8px' }}>{w.icon}</div>
              </div>

              <div className="world-card-body">
                <h3 className="world-card-title">{w.gameTitle}</h3>
                <div className="world-card-topic">World {w.id}: {w.name}</div>
                <p className="world-card-desc">
                  {w.id === 5
                    ? '4 mini-zone games: Union, Intersection, Difference & Complement!'
                    : `Reward: ${w.rewardIcon} ${w.rewardName}`}
                </p>
                <button
                  className={`btn btn-sm ${gameReady ? 'btn-gold' : unlocked ? 'btn-primary' : 'btn-secondary'}`}
                  disabled={!unlocked}
                  onClick={() => {
                    sound.click();
                    onOpenWorld(w.id, gameReady ? 'game' : 'story');
                  }}
                >
                  {gameReady ? (
                    <>
                      <Play size={14} /> Play Game Now
                    </>
                  ) : unlocked ? (
                    <>Learn Concept First</>
                  ) : (
                    <>
                      <Lock size={14} /> Complete W{w.id - 1}
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <SettiMascot
        compact
        mood="excited"
        message="Tip: Finish each world's Quick Check once, and its mini-game stays unlocked here forever for high-score replays!"
      />
    </div>
  );
}

