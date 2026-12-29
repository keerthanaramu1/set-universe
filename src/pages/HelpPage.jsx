import React, { useState } from 'react';
import { HelpCircle, RotateCcw, BookOpen, Volume2, Accessibility } from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const CHEAT_SHEET = [
  { sym: '{ }', name: 'Curly Braces', desc: 'Used to list elements of a set.', ex: '{ 2, 4, 6 }' },
  { sym: '∅', name: 'Empty Set', desc: 'A set with zero elements.', ex: '∅ = { }' },
  { sym: '∈', name: 'Belongs to', desc: 'Shows an element is inside a set.', ex: '3 ∈ { 1, 2, 3 }' },
  { sym: '∉', name: 'Does not belong', desc: 'Shows an element is NOT inside a set.', ex: '7 ∉ { 1, 2, 3 }' },
  { sym: '⊆', name: 'Subset of', desc: 'Every element of first set is inside second.', ex: '{ 1, 2 } ⊆ { 1, 2, 3 }' },
  { sym: '⊂', name: 'Proper subset', desc: 'Inside and strictly smaller than the other set.', ex: '{ 1 } ⊂ { 1, 2 }' },
  { sym: 'U', name: 'Universal Set', desc: 'All elements under discussion.', ex: 'U = { 1, 2, 3, 4, 5 }' },
  { sym: '∪', name: 'Union', desc: 'All elements in A, or B, or both.', ex: '{1,2} ∪ {2,3} = {1,2,3}' },
  { sym: '∩', name: 'Intersection', desc: 'Only common elements in both sets.', ex: '{1,2} ∩ {2,3} = {2}' },
  { sym: 'A − B', name: 'Difference', desc: 'Elements in A that are NOT in B.', ex: '{1,2,3} − {3,4} = {1,2}' },
  { sym: "A′", name: 'Complement', desc: 'Elements in U that are NOT in A.', ex: 'U={1..4}, A={1,2} ⇒ A′={3,4}' },
  { sym: 'n(A)', name: 'Cardinality', desc: 'Count of distinct elements in A.', ex: 'n({ a, e, i }) = 3' },
];

export default function HelpPage() {
  const { resetProgress } = useGame();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div className="section-header" style={{ textAlign: 'left', marginLeft: 0, marginBottom: 0 }}>
        <span className="section-badge">
          <HelpCircle size={14} /> Explorer&apos;s Guide
        </span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}>How to Play SET UNIVERSE</h1>
        <p style={{ marginTop: '6px' }}>
          Everything you need to know about learning, playing games, earning rewards, and using
          Set Theory symbols!
        </p>
      </div>

      <SettiMascot
        mood="happy"
        message="Remember: you can NEVER lose the game! Wrong answers simply give you friendly hints and unlimited retries!"
      />

      <div className="grid-3">
        <div className="card">
          <BookOpen size={26} color="#7545D9" />
          <h3 style={{ marginTop: '8px', marginBottom: '6px' }}>Learn First, Play Next</h3>
          <p style={{ color: '#5C5477', fontSize: '0.94rem' }}>
            Every world walks you through: Story → Concept → Visual Demo → Worked Examples →
            Quick Check → Mini-Game → Treasure Reward!
          </p>
        </div>
        <div className="card">
          <Accessibility size={26} color="#0EA5E9" />
          <h3 style={{ marginTop: '8px', marginBottom: '6px' }}>Mobile & Keyboard Friendly</h3>
          <p style={{ color: '#5C5477', fontSize: '0.94rem' }}>
            Every drag-and-drop puzzle also works with simple tapping/clicking! All feedback uses
            both icons and clear text—never color alone.
          </p>
        </div>
        <div className="card">
          <Volume2 size={26} color="#16A34A" />
          <h3 style={{ marginTop: '8px', marginBottom: '6px' }}>Sound & Auto-Save</h3>
          <p style={{ color: '#5C5477', fontSize: '0.94rem' }}>
            Your progress saves automatically in your browser. Use the top bar icons to toggle
            gentle adventure music or mute sound effects anytime.
          </p>
        </div>
      </div>

      {/* Symbol Cheat Sheet */}
      <div className="card">
        <h2 style={{ fontSize: '1.5rem', marginBottom: '14px' }}>Set Theory Symbol Cheat Sheet</h2>
        <div className="grid-3" style={{ gap: '12px' }}>
          {CHEAT_SHEET.map((item) => (
            <div
              key={item.sym}
              style={{
                background: '#F7F4FF',
                borderRadius: '18px',
                padding: '14px',
                border: '2px solid rgba(117, 69, 217, 0.14)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <span
                  style={{
                    background: '#7545D9',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '10px',
                    fontSize: '1.05rem',
                  }}
                >
                  {item.sym}
                </span>
                <strong style={{ color: '#39216F' }}>{item.name}</strong>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#29243D' }}>{item.desc}</p>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#7545D9', marginTop: '4px' }}>
                Ex: {item.ex}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Progress */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem' }}>Start a Brand New Adventure?</h3>
          <p style={{ color: '#5C5477', fontSize: '0.9rem' }}>
            This clears all stars, coins, treasures, and unlocked worlds saved on this device.
          </p>
        </div>
        {!confirmReset ? (
          <button className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={15} /> Reset Progress
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              className="btn btn-sm"
              style={{ background: '#E04F6D', color: '#FFFFFF' }}
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
            >
              Confirm Reset
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

