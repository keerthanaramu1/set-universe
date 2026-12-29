import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, CheckCircle2, AlertCircle, Lightbulb, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const DOORS = [
  {
    id: 1,
    given: 'A = { a, e, i, o, u }',
    prompt: 'b  ___  A',
    options: ['∈', '∉', '⊆', 'U'],
    correct: '∉',
    hint: 'Is "b" a vowel inside set A?',
    explain: 'b is NOT in A, so we use ∉ (does not belong to).',
  },
  {
    id: 2,
    given: 'N = { 1, 2, 3, 4, 5 }',
    prompt: '3  ___  N',
    options: ['∈', '∉', '⊄', '∅'],
    correct: '∈',
    hint: 'Look closely inside { 1, 2, 3, 4, 5 }. Is 3 there?',
    explain: 'YES! 3 is an element of N, so 3 ∈ N.',
  },
  {
    id: 3,
    given: 'A = { 1, 2, 3, 4 }  and  B = { 2, 4 }',
    prompt: 'B  ___  A',
    options: ['∈', '∉', '⊆', '⊄'],
    correct: '⊆',
    hint: 'B is a SET (with curly braces). Is every element of B inside A?',
    explain: 'Both 2 and 4 are in A, so B is a subset of A: B ⊆ A.',
  },
  {
    id: 4,
    given: 'P = { 2, 4, 6 }  and  Q = { 2, 5 }',
    prompt: 'Q  ___  P',
    options: ['⊆', '⊄', '∈', 'U'],
    correct: '⊄',
    hint: 'Check if 5 is inside P!',
    explain: '5 is NOT in P, so Q is NOT a subset of P: Q ⊄ P.',
  },
  {
    id: 5,
    given: 'C = { red, blue, green, yellow }',
    prompt: 'What is n(C)?',
    options: ['2', '3', '4', '5'],
    correct: '4',
    hint: 'n(C) counts how many distinct elements are inside C.',
    explain: 'Count them: red (1), blue (2), green (3), yellow (4) → n(C) = 4!',
  },
  {
    id: 6,
    given: 'Any set A inside Universal set U',
    prompt: '∅  ___  A  (Always true!)',
    options: ['⊆', '∉', '⊄', 'n'],
    correct: '⊆',
    hint: 'Remember the special rule about the Empty Set!',
    explain: 'The empty set ∅ is a subset of EVERY set: ∅ ⊆ A.',
  },
];

export default function World3SymbolDoorGame({ onComplete }) {
  const { awardPoints } = useGame();
  const [idx, setIdx] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const door = DOORS[idx];

  const choose = (opt) => {
    if (unlocked) return;
    if (opt === door.correct) {
      sound.unlock();
      setUnlocked(true);
      awardPoints(12, 6);
      setFeedback({ type: 'success', text: `Door ${door.id} unlocked! ${door.explain}` });
    } else {
      sound.wrong();
      setMistakes((m) => m + 1);
      setFeedback({ type: 'error', text: `The rune "${opt}" didn't open the door. Try again!` });
    }
  };

  const next = () => {
    sound.click();
    if (idx + 1 < DOORS.length) {
      setIdx((i) => i + 1);
      setUnlocked(false);
      setFeedback(null);
      setShowHint(false);
    } else {
      const score = Math.max(60, Math.round(((DOORS.length - Math.min(mistakes, 3)) / DOORS.length) * 100));
      onComplete(score);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className="section-badge" style={{ marginBottom: 0, background: '#EFF6FF', color: '#1D4ED8' }}>
          💎 Unlock the Symbol Door • {idx + 1} / {DOORS.length}
        </span>
        <div style={{ display: 'flex', gap: '5px' }}>
          {DOORS.map((d, i) => (
            <span
              key={d.id}
              style={{
                width: '24px',
                height: '8px',
                borderRadius: '999px',
                background: i < idx || (i === idx && unlocked) ? '#56C785' : i === idx ? '#7545D9' : '#CBD5E1',
              }}
            />
          ))}
        </div>
      </div>

      {/* Magical Symbol Door Visual */}
      <motion.div
        animate={unlocked ? { scale: [1, 1.03, 1] } : {}}
        style={{
          borderRadius: '26px',
          padding: '28px 22px',
          textAlign: 'center',
          color: '#FFFFFF',
          background: unlocked
            ? 'linear-gradient(135deg, #16A34A 0%, #42D6C1 100%)'
            : 'linear-gradient(135deg, #1E1B4B 0%, #4338CA 58%, #0284C7 100%)',
          border: `4px solid ${unlocked ? '#FFD65A' : '#94A3B8'}`,
          boxShadow: '0 14px 30px rgba(30,27,75,0.28)',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', opacity: 0.92, fontWeight: 800, fontSize: '0.88rem' }}>
          {unlocked ? <Unlock size={19} /> : <Lock size={19} />}
          {unlocked ? `DOOR ${door.id} OPEN!` : `CRYSTAL DOOR ${door.id} LOCKED`}
        </div>
        <div style={{ marginTop: '10px', fontSize: '1.05rem', color: '#E0F2FE', fontWeight: 700 }}>
          Given: {door.given}
        </div>
        <div
          style={{
            marginTop: '14px',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.6rem, 3.6vw, 2.3rem)',
            fontWeight: 700,
            color: '#FFD65A',
          }}
        >
          {unlocked ? door.prompt.replace('___', door.correct) : door.prompt}
        </div>
      </motion.div>

      {/* Rune Choices */}
      <div className="option-grid">
        {door.options.map((opt) => (
          <button
            key={opt}
            className={`option-btn ${unlocked && opt === door.correct ? 'correct' : ''}`}
            style={{ justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '1.4rem', padding: '16px' }}
            disabled={unlocked}
            onClick={() => choose(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.type}`} role="alert">
          {feedback.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{feedback.text}</span>
        </div>
      )}

      {showHint && (
        <div className="feedback-banner hint">
          <Lightbulb size={20} />
          <span>Hint: {door.hint}</span>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
          <Lightbulb size={15} /> {showHint ? 'Hide Hint' : 'Need a Hint?'}
        </button>
        {unlocked && (
          <button className="btn btn-gold" onClick={next}>
            {idx + 1 < DOORS.length ? (
              <>Next Crystal Door <ArrowRight size={16} /></>
            ) : (
              <>Claim Crystal Diamond! <ArrowRight size={16} /></>
            )}
          </button>
        )}
      </div>

      <SettiMascot
        compact
        mood={unlocked ? 'excited' : 'thinking'}
        message={
          unlocked
            ? 'Click-clack! That symbol fit the lock like magic!'
            : 'Elements use ∈ or ∉. Sets (with curly braces) use ⊆ or ⊄!'
        }
      />
    </div>
  );
}

