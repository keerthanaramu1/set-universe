import React, { useState } from 'react';
import { BarChart3, Star, Coins, Trophy, Globe, ArrowRight, Award } from 'lucide-react';
import { WORLDS } from '../data/worlds.js';
import { BADGES, getLevelInfo } from '../data/rewards.js';
import { useGame } from '../context/GameContext.jsx';
import CertificateModal from '../components/CertificateModal.jsx';

export default function DashboardPage({ onOpenWorld, onNavigate }) {
  const { state, overallPercent, setExplorerName, isWorldCompleted, isWorldUnlocked } = useGame();
  const [nameDraft, setNameDraft] = useState(state.explorerName);
  const [showCert, setShowCert] = useState(false);

  const level = getLevelInfo(state.points);
  const recentBadges = BADGES.filter((b) => state.earnedBadges.includes(b.id)).slice(-3);
  const continueWorld = WORLDS.find((w) => w.id === state.lastWorldId) || WORLDS[0];

  return (
    <div>
      <div className="section-header" style={{ textAlign: 'left', marginLeft: 0 }}>
        <span className="section-badge">
          <BarChart3 size={14} /> Student Dashboard
        </span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}>
          Welcome back, {state.explorerName}! {level.current.icon}
        </h1>
        <p style={{ marginTop: '6px' }}>
          Current Level: <strong>Level {level.current.level} — {level.current.title}</strong> ({state.points} points)
        </p>
      </div>

      {/* Personalize Explorer Name */}
      <div className="card" style={{ marginBottom: '20px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, marginBottom: '6px', color: '#39216F' }}>
            <span>Overall Adventure Progress</span>
            <span>{overallPercent}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${overallPercent}%` }} />
          </div>
          <div style={{ fontSize: '0.84rem', color: '#5C5477', marginTop: '6px', fontWeight: 700 }}>
            {level.next
              ? `${level.next.minPoints - state.points} more points to reach Level ${level.next.level}: ${level.next.title}`
              : 'Maximum Explorer Rank Achieved!'}
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setExplorerName(nameDraft);
          }}
          style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
        >
          <input
            type="text"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            placeholder="Your explorer name"
            aria-label="Your explorer name"
            style={{ padding: '10px 14px', borderRadius: '14px', border: '2px solid #DDD6FE', fontWeight: 700 }}
          />
          <button type="submit" className="btn btn-secondary btn-sm">Save Name</button>
          <button type="button" className="btn btn-gold btn-sm" onClick={() => onOpenWorld(continueWorld.id)}>
            Continue W{continueWorld.id} <ArrowRight size={15} />
          </button>
        </form>
      </div>

      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#FFF7D6', color: '#B47A00' }}><Star size={24} fill="#FFD65A" /></div>
          <div><div className="kpi-value">{state.stars}</div><div className="kpi-label">Total Stars</div></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#FFF0E0', color: '#C25E00' }}><Coins size={24} /></div>
          <div><div className="kpi-value">{state.coins}</div><div className="kpi-label">Magical Coins</div></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#EBFDF5', color: '#1F8A4E' }}><Globe size={24} /></div>
          <div><div className="kpi-value">{state.completedWorlds.length}/7</div><div className="kpi-label">Worlds Completed</div></div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#EDE6FF', color: '#7545D9' }}><Trophy size={24} /></div>
          <div><div className="kpi-value">{state.earnedBadges.length}/{BADGES.length}</div><div className="kpi-label">Badges Collected</div></div>
        </div>
      </div>

      {/* Per-world status breakdown */}
      <div className="grid-2">
        <div className="card">
          <h2 style={{ fontSize: '1.35rem', marginBottom: '14px' }}>World-by-World Status</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {WORLDS.map((w) => {
              const completed = isWorldCompleted(w.id);
              const unlocked = isWorldUnlocked(w.id);
              const wp = state.worldProgress[w.id] || { starsEarned: 0, bestScore: 0 };
              return (
                <div
                  key={w.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '10px 14px',
                    borderRadius: '16px',
                    background: completed ? '#E8FBF0' : unlocked ? '#F5F0FF' : '#F4F4F5',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.4rem' }}>{w.icon}</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.94rem', color: '#29243D' }}>
                        W{w.id}: {w.shortName}
                      </div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#5C5477' }}>
                        {completed ? `Completed • Best ${wp.bestScore}%` : unlocked ? 'Unlocked' : 'Locked'}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.95rem' }}>
                    {'⭐'.repeat(wp.starsEarned || 0)}{'☆'.repeat(3 - (wp.starsEarned || 0))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Recent Achievements</h2>
          {recentBadges.length === 0 ? (
            <p style={{ color: '#5C5477', fontWeight: 600 }}>
              Complete your first lesson concept in World 1 to earn your first badge!
            </p>
          ) : (
            recentBadges.map((b) => (
              <div
                key={b.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '16px',
                  background: '#FFF9E5',
                  border: '2px solid #FFD65A',
                }}
              >
                <span style={{ fontSize: '1.9rem' }}>{b.icon}</span>
                <div>
                  <div style={{ fontWeight: 800, color: '#39216F' }}>{b.title}</div>
                  <div style={{ fontSize: '0.84rem', color: '#5C5477' }}>{b.description}</div>
                </div>
              </div>
            ))
          )}
          <div style={{ marginTop: 'auto', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('achievements')}>
              View All Badges
            </button>
            {state.completedWorlds.includes(7) && (
              <button className="btn btn-gold btn-sm" onClick={() => setShowCert(true)}>
                <Award size={15} /> Master Certificate
              </button>
            )}
          </div>
        </div>
      </div>

      {showCert && <CertificateModal onClose={() => setShowCert(false)} />}
    </div>
  );
}

