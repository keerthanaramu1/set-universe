import React from 'react';
import { Gem, Lock, CheckCircle2, Sparkles } from 'lucide-react';
import { TREASURES, ACCESSORIES } from '../data/rewards.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

export default function TreasureChestPage() {
  const { state, equipAccessory, isWorldCompleted } = useGame();

  return (
    <div>
      <div className="section-header" style={{ textAlign: 'left', marginLeft: 0 }}>
        <span className="section-badge">
          <Gem size={14} /> My Treasure Chest
        </span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}>Magical Treasures & SETTI Accessories</h1>
        <p style={{ marginTop: '6px' }}>
          Collected: <strong>{state.earnedTreasures.length} / {TREASURES.length}</strong> treasures •{' '}
          <strong>{state.coins}</strong> coins • <strong>{state.stars}</strong> stars.
        </p>
      </div>

      <h2 style={{ fontSize: '1.45rem', marginBottom: '14px' }}>World Treasures</h2>
      <div className="worlds-grid" style={{ marginBottom: '34px' }}>
        {TREASURES.map((t) => {
          const earned = state.earnedTreasures.includes(t.id);
          return (
            <div
              key={t.id}
              className="card"
              style={{
                textAlign: 'center',
                borderColor: earned ? '#FFD65A' : '#DDD6FE',
                background: earned ? 'linear-gradient(180deg, #FFFDF2 0%, #FFF7D6 100%)' : '#F8F6FC',
                opacity: earned ? 1 : 0.78,
              }}
            >
              <div style={{ fontSize: '3.4rem', filter: earned ? 'none' : 'grayscale(1) opacity(0.5)' }} aria-hidden="true">
                {t.icon}
              </div>
              <div style={{ marginTop: '8px', fontSize: '0.76rem', fontWeight: 800, color: earned ? '#B47A00' : '#7C7494', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t.rarity} • {t.type}
              </div>
              <h3 style={{ fontSize: '1.2rem', marginTop: '4px' }}>{t.name}</h3>
              <p style={{ fontSize: '0.88rem', color: '#5C5477', marginTop: '6px' }}>{t.description}</p>
              <div style={{ marginTop: '12px' }}>
                {earned ? (
                  <span className="world-status-pill completed">
                    <CheckCircle2 size={14} /> Collected!
                  </span>
                ) : (
                  <span className="world-status-pill locked">
                    <Lock size={13} /> Complete World {t.worldId}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* SETTI Character Accessories */}
      <h2 style={{ fontSize: '1.45rem', marginBottom: '12px' }}>
        <Sparkles size={20} style={{ verticalAlign: 'middle' }} /> Dress Up SETTI
      </h2>
      <div style={{ marginBottom: '16px' }}>
        <SettiMascot
          mood="happy"
          message="Unlock accessories by finishing worlds, then tap any unlocked accessory to wear it right on my head!"
        />
      </div>
      <div className="grid-4">
        {ACCESSORIES.map((acc) => {
          const unlocked = acc.unlockWorld === 0 || isWorldCompleted(acc.unlockWorld);
          const equipped = state.equippedAccessory === acc.id;
          return (
            <button
              key={acc.id}
              disabled={!unlocked}
              onClick={() => equipAccessory(acc.id)}
              className="card"
              style={{
                textAlign: 'center',
                padding: '16px',
                borderColor: equipped ? '#7545D9' : unlocked ? '#DDD6FE' : '#E2E8F0',
                background: equipped ? '#EDE6FF' : unlocked ? '#FFFFFF' : '#F4F4F5',
                opacity: unlocked ? 1 : 0.65,
              }}
            >
              <div style={{ fontSize: '2.2rem' }}>{unlocked ? acc.icon : '🔒'}</div>
              <div style={{ fontWeight: 800, color: '#39216F', marginTop: '6px' }}>{acc.name}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: equipped ? '#7545D9' : '#5C5477', marginTop: '3px' }}>
                {equipped ? '✨ Equipped' : unlocked ? 'Tap to Equip' : `Finish World ${acc.unlockWorld}`}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

