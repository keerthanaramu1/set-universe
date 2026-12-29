import React, { useState } from 'react';
import { Lock, CheckCircle2, Sparkles, ArrowRight, Star, Compass } from 'lucide-react';
import { WORLDS } from '../data/worlds.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';
import { sound } from '../utils/sound.js';

export default function AdventureMapPage({ onOpenWorld }) {
  const { isWorldUnlocked, isWorldCompleted, state } = useGame();
  const [selectedId, setSelectedId] = useState(state.lastWorldId || 1);
  const selected = WORLDS.find((w) => w.id === selectedId) || WORLDS[0];
  const selectedUnlocked = isWorldUnlocked(selected.id);
  const selectedCompleted = isWorldCompleted(selected.id);
  const selectedWp = state.worldProgress[selected.id] || { starsEarned: 0, bestScore: 0 };

  const pathD =
    'M 130 405 C 185 330, 220 270, 285 270 C 350 270, 385 405, 440 405 C 500 405, 525 255, 585 255 C 655 255, 680 405, 745 405 C 815 405, 835 255, 895 255 C 960 255, 990 190, 1050 155';

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div>
          <span className="section-badge">
            <Compass size={14} /> Interactive World Map
          </span>
          <h1 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>The Set Universe Adventure Map</h1>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <span className="math-pill">✅ Completed: {state.completedWorlds.length}/7</span>
          <span className="math-pill">🔓 Unlocked: {state.unlockedWorlds.length}/7</span>
        </div>
      </div>

      {/* Interactive SVG Fantasy Floating Islands Map */}
      <div className="map-stage" role="region" aria-label="Interactive fantasy map of 7 worlds">
        <svg viewBox="0 0 1180 510" className="map-svg">
          <defs>
            <filter id="islandShadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#1E1144" floodOpacity="0.45" />
            </filter>
            <linearGradient id="pathGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#56C785" />
              <stop offset="50%" stopColor="#FFD65A" />
              <stop offset="100%" stopColor="#FF819B" />
            </linearGradient>
          </defs>

          {/* Twinkling stars & clouds */}
          {[
            [90, 70, 3], [210, 110, 2.5], [380, 62, 3.2], [520, 88, 2],
            [680, 56, 3], [820, 92, 2.6], [960, 52, 3.2], [1110, 84, 2.4],
            [140, 210, 2], [460, 165, 2.2], [1080, 310, 2.8], [930, 420, 2.4],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF3B0" opacity="0.85" />
          ))}

          {/* Fluffy fantasy clouds */}
          <g fill="rgba(255,255,255,0.16)">
            <ellipse cx="180" cy="465" rx="95" ry="26" />
            <ellipse cx="560" cy="470" rx="120" ry="28" />
            <ellipse cx="980" cy="460" rx="115" ry="26" />
            <ellipse cx="420" cy="115" rx="70" ry="18" />
            <ellipse cx="830" cy="130" rx="80" ry="20" />
          </g>

          {/* Dotted adventure path */}
          <path d={pathD} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="14" strokeLinecap="round" />
          <path
            d={pathD}
            fill="none"
            stroke="url(#pathGlow)"
            strokeWidth="6"
            strokeDasharray="12 12"
            strokeLinecap="round"
          />

          {/* Floating Island Nodes */}
          {WORLDS.map((world) => {
            const unlocked = isWorldUnlocked(world.id);
            const completed = isWorldCompleted(world.id);
            const isSel = selected.id === world.id;
            const { x, y } = world.mapPos;
            const wp = state.worldProgress[world.id] || { starsEarned: 0 };

            return (
              <g
                key={world.id}
                transform={`translate(${x}, ${y})`}
                onClick={() => {
                  sound.click();
                  setSelectedId(world.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    sound.click();
                    setSelectedId(world.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`World ${world.id}: ${world.name}. ${completed ? 'Completed' : unlocked ? 'Unlocked' : 'Locked'}`}
                style={{ cursor: 'pointer' }}
                filter="url(#islandShadow)"
              >
                {/* Selection glowing portal ring */}
                {isSel && (
                  <ellipse
                    cx="0"
                    cy="2"
                    rx="74"
                    ry="54"
                    fill="none"
                    stroke="#FFD65A"
                    strokeWidth="5"
                    strokeDasharray="10 6"
                  />
                )}

                {/* Floating island rocky underside */}
                <path
                  d="M -52 12 Q 0 64 52 12 Z"
                  fill={unlocked ? '#6B4C35' : '#3C3454'}
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="2"
                />

                {/* Island top grassy/magical surface */}
                <ellipse
                  cx="0"
                  cy="4"
                  rx="58"
                  ry="28"
                  fill={unlocked ? world.theme.primary : '#4B4463'}
                  stroke={completed ? '#FFD65A' : unlocked ? '#FFFFFF' : '#7C7494'}
                  strokeWidth="3.5"
                />

                {/* Inner glowing disc */}
                <circle
                  cx="0"
                  cy="-24"
                  r="30"
                  fill={unlocked ? '#FFFFFF' : '#2E2742'}
                  stroke={completed ? '#56C785' : unlocked ? world.theme.accent : '#6B6285'}
                  strokeWidth="4"
                />

                {/* World Emoji or Lock */}
                <text
                  x="0"
                  y="-22"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="28"
                  style={{ filter: unlocked ? 'none' : 'grayscale(1) opacity(0.6)' }}
                >
                  {unlocked ? world.icon : '🔒'}
                </text>

                {/* Status Badge */}
                <circle
                  cx="26"
                  cy="-44"
                  r="12"
                  fill={completed ? '#56C785' : unlocked ? '#FFD65A' : '#475569'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x="26"
                  y="-43"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11"
                  fontWeight="800"
                  fill={completed || !unlocked ? '#FFFFFF' : '#29243D'}
                >
                  {completed ? '✓' : unlocked ? world.id : '•'}
                </text>

                {/* Island Name Pill */}
                <rect
                  x="-64"
                  y="38"
                  width="128"
                  height="26"
                  rx="13"
                  fill={isSel ? '#FFD65A' : 'rgba(255,255,255,0.94)'}
                />
                <text
                  x="0"
                  y="52"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="12"
                  fontWeight="800"
                  fontFamily="Fredoka, sans-serif"
                  fill="#29243D"
                >
                  W{world.id}: {world.shortName}
                </text>

                {/* Earned stars */}
                {unlocked && (
                  <text x="0" y="76" textAnchor="middle" fontSize="13">
                    {'⭐'.repeat(wp.starsEarned || 0)}{'☆'.repeat(3 - (wp.starsEarned || 0))}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected World Preview Panel */}
      <div className="card card-elevated" style={{ marginTop: '22px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '22px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              background: selected.theme.gradient,
              color: '#FFFFFF',
              padding: '22px',
              borderRadius: '22px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="world-num-pill">World {selected.id}</span>
              <span className={`world-status-pill ${selectedCompleted ? 'completed' : !selectedUnlocked ? 'locked' : ''}`}>
                {selectedCompleted ? (
                  <>
                    <CheckCircle2 size={14} /> Completed
                  </>
                ) : selectedUnlocked ? (
                  <>
                    <Sparkles size={14} /> Unlocked
                  </>
                ) : (
                  <>
                    <Lock size={13} /> Locked
                  </>
                )}
              </span>
            </div>
            <div style={{ fontSize: '3rem', margin: '10px 0 4px' }}>{selected.icon}</div>
            <h2 style={{ color: '#FFFFFF', fontSize: '1.55rem' }}>{selected.name}</h2>
            <p style={{ opacity: 0.94, fontWeight: 700, marginTop: '4px' }}>{selected.topic}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p style={{ fontSize: '1.02rem', color: '#29243D', fontWeight: 600 }}>{selected.summary}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <span className="math-pill">🎮 Game: {selected.gameTitle}</span>
              <span className="math-pill">{selected.rewardIcon} Reward: {selected.rewardName}</span>
              <span className="math-pill">
                <Star size={14} fill="#FFD65A" color="#B47A00" /> {selectedWp.starsEarned || 0}/3 Stars
              </span>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '4px' }}>
              <button
                className={`btn btn-lg ${selectedCompleted ? 'btn-success' : selectedUnlocked ? 'btn-gold' : 'btn-secondary'}`}
                disabled={!selectedUnlocked}
                onClick={() => {
                  sound.unlock();
                  onOpenWorld(selected.id);
                }}
              >
                {selectedCompleted ? (
                  <>Replay World {selected.id} <ArrowRight size={18} /></>
                ) : selectedUnlocked ? (
                  <>Start World {selected.id} <ArrowRight size={18} /></>
                ) : (
                  <><Lock size={17} /> Complete World {selected.id - 1} First</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <SettiMascot
          compact
          mood={selectedUnlocked ? 'excited' : 'thinking'}
          message={
            selectedUnlocked
              ? `World ${selected.id} is ready! Tap "Start World ${selected.id}" to learn the concept, play ${selected.gameTitle}, and win the ${selected.rewardName}!`
              : `World ${selected.id} is still glowing behind a portal lock. Finish World ${selected.id - 1} to open the bridge!`
          }
        />
      </div>
    </div>
  );
}

