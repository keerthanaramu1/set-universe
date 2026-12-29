import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Lightbulb, ArrowRight, Sparkles } from 'lucide-react';
import { VennDiagram } from '../components/VennDiagram.jsx';
import {
  setUnion,
  setIntersection,
  setDifference,
  setComplement,
  setsEqual,
  formatSet,
} from '../utils/setMath.js';
import { sound } from '../utils/sound.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const ZONES = [
  {
    id: 'union',
    badge: 'ZONE A • UNION (∪)',
    title: 'Collect All the Stars',
    color: '#9333EA',
    U: ['1', '2', '3', '4', '5', '6'],
    A: ['1', '2', '3'],
    B: ['3', '4', '5'],
    highlight: 'union',
    rule: 'Union (A ∪ B) means ALL unique elements in A, or B, or both!',
    prompt: 'Tap EVERY element that belongs to A ∪ B (do not include elements outside both circles!):',
    hint: 'Highlight both circles in your head: take 1, 2, 3 from A and 4, 5 from B (3 is counted once!).',
    target: ['1', '2', '3', '4', '5'],
  },
  {
    id: 'intersection',
    badge: 'ZONE B • INTERSECTION (∩)',
    title: 'Find the Common Treasure',
    color: '#0891B2',
    U: ['🍎', '🍌', '🍇', '🍊', '🍓', '🥝'],
    A: ['🍎', '🍌', '🍇'],
    B: ['🍇', '🍊', '🍓'],
    highlight: 'intersection',
    rule: 'Intersection (A ∩ B) means ONLY the elements shared by BOTH A and B!',
    prompt: 'Tap ONLY the common treasure found in BOTH sets (A ∩ B):',
    hint: 'Look at the glowing overlapping lens in the middle of the Venn diagram.',
    target: ['🍇'],
  },
  {
    id: 'difference',
    badge: 'ZONE C • DIFFERENCE (A − B)',
    title: 'Protect Your Treasure',
    color: '#E11D48',
    U: ['1', '2', '3', '4', '5', '6'],
    A: ['1', '2', '3'],
    B: ['3', '4', '5'],
    highlight: 'diffAB',
    rule: 'Difference (A − B) keeps elements inside A that are NOT inside B. Direction matters!',
    prompt: 'Tap ONLY the elements that belong to A − B (A only, protected from B):',
    hint: 'Start with A = { 1, 2, 3 } and remove 3 because 3 is also inside B!',
    target: ['1', '2'],
  },
  {
    id: 'complement',
    badge: 'ZONE D • COMPLEMENT (A′)',
    title: 'Find the Missing Elements',
    color: '#D97706',
    U: ['1', '2', '3', '4', '5', '6'],
    A: ['1', '2', '3'],
    B: ['3', '4', '5'],
    highlight: 'compA',
    rule: 'Complement (A′ or Aᶜ) holds EVERY element in the Universal Set U that is NOT inside A!',
    prompt: 'Tap ALL elements inside U that are outside circle A (A′):',
    hint: 'Cross out 1, 2, and 3 from U = { 1, 2, 3, 4, 5, 6 }. What stays?',
    target: ['4', '5', '6'],
  },
];

export default function World5OperationsGame({ onComplete }) {
  const { awardPoints, completeZone, state } = useGame();
  const [zoneIdx, setZoneIdx] = useState(0);
  const [picked, setPicked] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [zoneCleared, setZoneCleared] = useState(() =>
    ZONES.map((z) => state.completedZones.includes(z.id))
  );
  const [mistakes, setMistakes] = useState(0);

  const zone = ZONES[zoneIdx];
  const isCleared = zoneCleared[zoneIdx];
  const onlyA = setDifference(zone.A, zone.B);
  const both = setIntersection(zone.A, zone.B);
  const onlyB = setDifference(zone.B, zone.A);
  const outside = setComplement(setUnion(zone.A, zone.B), zone.U);

  const toggleItem = (item) => {
    if (isCleared) return;
    sound.click();
    setPicked((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
    setFeedback(null);
  };

  const checkAnswer = () => {
    if (picked.length === 0) {
      setFeedback({ type: 'info', text: 'Tap one or more elements above before checking!' });
      return;
    }
    if (setsEqual(picked, zone.target)) {
      sound.correct();
      const updated = [...zoneCleared];
      updated[zoneIdx] = true;
      setZoneCleared(updated);
      completeZone(zone.id);
      awardPoints(20, 12);
      setFeedback({
        type: 'success',
        text: `Zone ${String.fromCharCode(65 + zoneIdx)} conquered! Exact set: ${formatSet(zone.target)}.`,
      });
    } else {
      sound.wrong();
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'error',
        text: `Your selection ${formatSet(picked)} isn't quite right. Look at the highlighted yellow region in the Venn diagram!`,
      });
    }
  };

  const nextZone = () => {
    sound.click();
    const allCleared = zoneCleared.every(Boolean);
    if (zoneIdx + 1 < ZONES.length) {
      setZoneIdx((i) => i + 1);
      setPicked([]);
      setFeedback(null);
      setShowHint(false);
    } else if (allCleared) {
      const score = Math.max(70, 100 - mistakes * 6);
      onComplete(score);
    } else {
      const firstRemaining = zoneCleared.findIndex((c) => !c);
      if (firstRemaining !== -1) {
        setZoneIdx(firstRemaining);
        setPicked([]);
        setFeedback(null);
        setShowHint(false);
      }
    }
  };

  const allCleared = zoneCleared.every(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Zone Switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {ZONES.map((z, i) => (
          <button
            key={z.id}
            className={`step-chip ${zoneIdx === i ? 'active' : zoneCleared[i] ? 'done' : ''}`}
            onClick={() => {
              sound.click();
              setZoneIdx(i);
              setPicked([]);
              setFeedback(null);
              setShowHint(false);
            }}
          >
            {zoneCleared[i] ? '✅' : ['A', 'B', 'C', 'D'][i]} {z.id.charAt(0).toUpperCase() + z.id.slice(1)}
          </button>
        ))}
      </div>

      <div
        style={{
          background: `${zone.color}14`,
          border: `2px solid ${zone.color}55`,
          borderRadius: '20px',
          padding: '16px 18px',
        }}
      >
        <div style={{ fontWeight: 800, fontSize: '0.8rem', color: zone.color, letterSpacing: '0.05em' }}>
          {zone.badge}
        </div>
        <h3 style={{ fontSize: '1.4rem', marginTop: '2px' }}>{zone.title}</h3>
        <p style={{ color: '#29243D', fontWeight: 700, marginTop: '4px' }}>{zone.rule}</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'center' }}>
        <VennDiagram
          highlight={zone.highlight}
          placements={{ onlyA, both, onlyB, outside }}
          activeHighlightLabel={zone.badge}
          height={275}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <span className="math-pill">U = {formatSet(zone.U)}</span>
            <span className="math-pill">A = {formatSet(zone.A)}</span>
            <span className="math-pill">B = {formatSet(zone.B)}</span>
          </div>

          <p style={{ fontWeight: 700, color: '#29243D' }}>{zone.prompt}</p>

          <div className="item-pool">
            {zone.U.map((item) => {
              const sel = picked.includes(item);
              const showRight = isCleared && zone.target.includes(item);
              return (
                <button
                  key={item}
                  className={`token-chip ${showRight ? 'correct' : sel ? 'selected' : ''}`}
                  onClick={() => toggleItem(item)}
                  disabled={isCleared}
                  aria-pressed={sel}
                >
                  {showRight ? '✓ ' : ''}
                  {item}
                </button>
              );
            })}
          </div>

          <div style={{ fontWeight: 800, color: '#39216F', fontSize: '0.92rem' }}>
            Your Set: <span className="math-pill">{formatSet(isCleared ? zone.target : picked)}</span>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {!isCleared && (
              <button className="btn btn-primary btn-sm" onClick={checkAnswer}>
                <Sparkles size={15} /> Check My Answer
              </button>
            )}
            <button className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
              <Lightbulb size={15} /> {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          </div>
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
          <span>Hint: {zone.hint}</span>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
        {(isCleared || allCleared) && (
          <button className="btn btn-gold glow" onClick={allCleared && zoneIdx === ZONES.length - 1 ? () => onComplete(Math.max(70, 100 - mistakes * 6)) : nextZone}>
            {allCleared ? (
              <>Claim Operation Crown! <ArrowRight size={16} /></>
            ) : (
              <>Go to Next Zone <ArrowRight size={16} /></>
            )}
          </button>
        )}
      </div>

      <SettiMascot
        compact
        mood={isCleared ? 'celebrate' : 'magic'}
        message={
          allCleared
            ? 'All 4 elemental zones conquered! Your Operation Crown is glowing!'
            : `Look straight at the yellow shaded area—pick the elements sitting inside it!`
        }
      />
    </div>
  );
}

