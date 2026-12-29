import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Lightbulb, RotateCcw, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const ROUNDS = [
  {
    title: 'Round 1: Set of Vowels',
    prompt: 'Drag (or tap) ONLY the English vowels into the Magical Vowel Basket!',
    basketName: 'Vowels Set V = { ? }',
    hint: 'The 5 English vowels are A, E, I, O, and U.',
    items: ['A', 'B', 'E', 'K', 'I', 'M', 'O', 'U'],
    correct: ['A', 'E', 'I', 'O', 'U'],
  },
  {
    title: 'Round 2: Even Numbers Set',
    prompt: 'Sort ONLY the even numbers into the Even Basket!',
    basketName: 'Even Numbers E = { ? }',
    hint: 'Even numbers divide evenly by 2 (no remainder). Check 2, 4, 6, 8, 10!',
    items: ['2', '3', '4', '7', '6', '9', '8', '11'],
    correct: ['2', '4', '6', '8'],
  },
  {
    title: 'Round 3: Set of Fruits',
    prompt: 'Gather ONLY the fruits into the Garden Harvest Basket!',
    basketName: 'Fruits Set F = { ? }',
    hint: 'Watch out for school items and vehicles—they are NOT fruits!',
    items: ['🍎', '📚', '🍌', '✏️', '🍇', '🚗', '🍊', '🎸'],
    correct: ['🍎', '🍌', '🍇', '🍊'],
  },
];

export default function World1SortingGame({ onComplete }) {
  const { awardPoints } = useGame();
  const [roundIdx, setRoundIdx] = useState(0);
  const [basket, setBasket] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [isOver, setIsOver] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [roundDone, setRoundDone] = useState(false);

  const round = ROUNDS[roundIdx];
  const pool = round.items.filter((x) => !basket.includes(x));

  const tryPlaceItem = (item) => {
    if (roundDone || basket.includes(item)) return;
    if (round.correct.includes(item)) {
      sound.correct();
      const next = [...basket, item];
      setBasket(next);
      awardPoints(10, 5);
      setFeedback({ type: 'success', text: `Awesome! "${item}" belongs in ${round.basketName}.` });
      if (next.length === round.correct.length) {
        setRoundDone(true);
        setFeedback({
          type: 'success',
          text: `Round complete! You built { ${next.join(', ')} } accurately!`,
        });
      }
    } else {
      sound.wrong();
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'error',
        text: `Oops! "${item}" does not fit the rule for this set. Try another item!`,
      });
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    const item = e.dataTransfer.getData('text/plain');
    if (item) tryPlaceItem(item);
  };

  const handleNext = () => {
    sound.click();
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((i) => i + 1);
      setBasket([]);
      setFeedback(null);
      setShowHint(false);
      setRoundDone(false);
    } else {
      const totalItems = ROUNDS.reduce((sum, r) => sum + r.correct.length, 0);
      const score = Math.max(60, Math.round(((totalItems - Math.min(mistakes, 4)) / totalItems) * 100));
      onComplete(score);
    }
  };

  const handleReset = () => {
    sound.click();
    setBasket([]);
    setFeedback(null);
    setRoundDone(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className="section-badge" style={{ marginBottom: 0, background: '#EBFDF5', color: '#1F8A4E' }}>
          🌻 The Sorting Garden • Round {roundIdx + 1} of {ROUNDS.length}
        </span>
        <span className="math-pill">
          Collected: {basket.length} / {round.correct.length}
        </span>
      </div>

      <h3 style={{ fontSize: '1.45rem' }}>{round.title}</h3>
      <p style={{ color: '#5C5477', fontWeight: 700 }}>{round.prompt}</p>

      {/* Item Pool */}
      <div>
        <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#7545D9', marginBottom: '6px' }}>
          Mixed Garden Items (Drag into basket OR simply tap an item!)
        </div>
        <div className="item-pool">
          {pool.length === 0 ? (
            <span style={{ color: '#5C5477', fontWeight: 700 }}>All items checked!</span>
          ) : (
            pool.map((item) => (
              <button
                key={item}
                className="token-chip"
                draggable={!roundDone}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', item)}
                onClick={() => tryPlaceItem(item)}
                disabled={roundDone}
                aria-label={`Sort item ${item}`}
              >
                {item}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Drop Basket */}
      <div
        className={`basket-zone ${isOver ? 'over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsOver(true);
        }}
        onDragLeave={() => setIsOver(false)}
        onDrop={handleDrop}
        role="region"
        aria-label={round.basketName}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: '#1F8A4E' }}>
            🧺 {round.basketName}
          </strong>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#5C5477' }}>
            {basket.length === 0 ? 'Empty basket — drop items here' : `{ ${basket.join(', ')} }`}
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {basket.map((item) => (
            <span key={item} className="token-chip correct" style={{ cursor: 'default' }}>
              <CheckCircle2 size={15} /> {item}
            </span>
          ))}
        </div>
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
          <span>Hint: {round.hint}</span>
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
            <Lightbulb size={15} /> {showHint ? 'Hide Hint' : 'Need a Hint?'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handleReset} disabled={roundDone}>
            <RotateCcw size={15} /> Reset Round
          </button>
        </div>

        {roundDone && (
          <button className="btn btn-gold" onClick={handleNext}>
            {roundIdx + 1 < ROUNDS.length ? (
              <>Next Round <ArrowRight size={16} /></>
            ) : (
              <>Claim First Treasure Chest! <ArrowRight size={16} /></>
            )}
          </button>
        )}
      </div>

      <SettiMascot
        compact
        mood={roundDone ? 'celebrate' : feedback?.type === 'error' ? 'encourage' : 'happy'}
        message={
          roundDone
            ? 'Fantastic sorting! Every object in your basket follows the set rule perfectly!'
            : feedback?.type === 'error'
              ? "Don't worry! Try again. You're getting closer!"
              : 'Tap or drag the matching elements straight into the basket!'
        }
      />
    </div>
  );
}

