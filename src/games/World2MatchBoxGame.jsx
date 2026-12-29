import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Lightbulb, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const SET_TYPES = [
  { id: 'empty', label: 'Empty Set (∅)', color: '#64748B' },
  { id: 'singleton', label: 'Singleton Set', color: '#D97706' },
  { id: 'finite', label: 'Finite Set', color: '#16A34A' },
  { id: 'infinite', label: 'Infinite Set', color: '#2563EB' },
  { id: 'equal', label: 'Equal Sets', color: '#9333EA' },
  { id: 'equivalent', label: 'Equivalent Sets', color: '#DB2777' },
  { id: 'disjoint', label: 'Disjoint Sets', color: '#0891B2' },
];

const BOXES = [
  {
    id: 'b1',
    title: 'Box 1',
    display: '{  } — Months with 35 days',
    answer: 'empty',
    hint: 'Count how many months have 35 days: zero!',
    explain: 'Zero elements means it is an Empty (Null) Set.',
  },
  {
    id: 'b2',
    title: 'Box 2',
    display: '{ ⭐ } — Even prime numbers',
    answer: 'singleton',
    hint: 'The only even prime number is 2—just ONE element!',
    explain: 'Exactly one element makes it a Singleton Set.',
  },
  {
    id: 'b3',
    title: 'Box 3',
    display: '{ 1, 2, 3, 4, ... } — Natural numbers',
    answer: 'infinite',
    hint: 'The dots "..." mean the counting never stops!',
    explain: 'It goes on forever, so it is an Infinite Set.',
  },
  {
    id: 'b4',
    title: 'Box 4',
    display: '{ 🍎, 🍌, 🍇, 🍊, 🍐 }',
    answer: 'finite',
    hint: 'Can you finish counting all the fruits? Yes, 5!',
    explain: 'A countable, ending collection is a Finite Set.',
  },
  {
    id: 'b5',
    title: 'Box 5',
    display: '{ a, b, c }  &  { c, a, b }',
    answer: 'equal',
    hint: 'Order does not matter inside sets—compare the exact elements!',
    explain: 'Both boxes have the exact same elements, so they are Equal Sets.',
  },
  {
    id: 'b6',
    title: 'Box 6',
    display: '{ red, blue }  &  { 7, 8 }',
    answer: 'equivalent',
    hint: 'Different elements, but count how many are inside each box!',
    explain: 'Both have 2 elements (same cardinality), so they are Equivalent Sets.',
  },
  {
    id: 'b7',
    title: 'Box 7',
    display: '{ 1, 3, 5 }  &  { 2, 4, 6 }',
    answer: 'disjoint',
    hint: 'Do these two boxes share ANY common number?',
    explain: 'Zero common elements means they are Disjoint Sets!',
  },
];

export default function World2MatchBoxGame({ onComplete }) {
  const { awardPoints } = useGame();
  const [selectedType, setSelectedType] = useState(null);
  const [matched, setMatched] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const matchedCount = Object.keys(matched).length;
  const allDone = matchedCount === BOXES.length;

  const tryMatch = (boxId, typeId) => {
    if (matched[boxId]) return;
    const box = BOXES.find((b) => b.id === boxId);
    if (!typeId) {
      setFeedback({ type: 'info', text: 'First pick a Set Type card above (or drag it onto a Magic Box)!' });
      return;
    }
    if (box.answer === typeId) {
      sound.correct();
      setMatched((prev) => ({ ...prev, [boxId]: typeId }));
      setSelectedType(null);
      awardPoints(10, 6);
      setFeedback({ type: 'success', text: `Spot on! ${box.title} is ${SET_TYPES.find((t) => t.id === typeId).label}. ${box.explain}` });
    } else {
      sound.wrong();
      setMistakes((m) => m + 1);
      setFeedback({ type: 'error', text: `Not quite for ${box.title}. Hint: ${box.hint}` });
    }
  };

  const remainingTypes = SET_TYPES.filter((t) => !Object.values(matched).includes(t.id));

  const finish = () => {
    const score = Math.max(60, Math.round(((BOXES.length - Math.min(mistakes, 3)) / BOXES.length) * 100));
    onComplete(score);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className="section-badge" style={{ marginBottom: 0, background: '#FFF5EB', color: '#C25E00' }}>
          📦 Match the Magic Box
        </span>
        <span className="math-pill">Matched: {matchedCount} / {BOXES.length}</span>
      </div>

      <p style={{ color: '#5C5477', fontWeight: 700 }}>
        Drag a Set Type card onto its matching Magic Box—or tap a Set Type first, then tap the matching Box!
      </p>

      {/* Type Cards Pool */}
      <div>
        <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#7545D9', marginBottom: '6px' }}>
          Step 1: Choose a Set Type Card
        </div>
        <div className="item-pool">
          {remainingTypes.length === 0 ? (
            <span style={{ color: '#1F8A4E', fontWeight: 800 }}>All 7 types matched!</span>
          ) : (
            remainingTypes.map((t) => (
              <button
                key={t.id}
                className={`token-chip ${selectedType === t.id ? 'selected' : ''}`}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', t.id)}
                onClick={() => {
                  sound.click();
                  setSelectedType(selectedType === t.id ? null : t.id);
                }}
              >
                {t.label}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Magic Boxes Grid */}
      <div className="grid-2" style={{ gap: '12px' }}>
        {BOXES.map((box) => {
          const isMatched = Boolean(matched[box.id]);
          const matchedMeta = isMatched ? SET_TYPES.find((t) => t.id === matched[box.id]) : null;
          return (
            <button
              key={box.id}
              onClick={() => tryMatch(box.id, selectedType)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const typeId = e.dataTransfer.getData('text/plain');
                tryMatch(box.id, typeId);
              }}
              disabled={isMatched}
              style={{
                textAlign: 'left',
                padding: '16px',
                borderRadius: '20px',
                border: `2.5px ${isMatched ? 'solid' : 'dashed'} ${isMatched ? '#56C785' : selectedType ? '#7545D9' : '#CBD5E1'}`,
                background: isMatched ? '#E8FBF0' : selectedType ? '#FAF5FF' : '#FFFFFF',
                cursor: isMatched ? 'default' : 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <strong style={{ fontFamily: 'var(--font-display)', color: '#39216F' }}>
                  {isMatched ? '🔓' : '📦'} {box.title}
                </strong>
                {isMatched && (
                  <span className="world-status-pill completed">
                    <CheckCircle2 size={13} /> {matchedMeta.label}
                  </span>
                )}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#29243D' }}>
                {box.display}
              </div>
              {showHint && !isMatched && (
                <div style={{ fontSize: '0.8rem', color: '#8A5D00', marginTop: '6px', fontWeight: 700 }}>
                  💡 {box.hint}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className={`feedback-banner ${feedback.type}`} role="alert">
          {feedback.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{feedback.text}</span>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
          <Lightbulb size={15} /> {showHint ? 'Hide Hints' : 'Show Box Hints'}
        </button>
        {allDone && (
          <button className="btn btn-gold glow" onClick={finish}>
            Claim Golden Key! <ArrowRight size={16} />
          </button>
        )}
      </div>

      <SettiMascot
        compact
        mood={allDone ? 'celebrate' : 'happy'}
        message={
          allDone
            ? 'Every single Magic Box opened! You truly know your Set Types!'
            : selectedType
              ? 'Great pick! Now tap the Magic Box that matches that type!'
              : 'Remember: Equal = same elements, Equivalent = same count, Disjoint = nothing shared!'
        }
      />
    </div>
  );
}

