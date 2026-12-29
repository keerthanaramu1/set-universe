import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Lightbulb, ArrowRight, Search } from 'lucide-react';
import { ThreeSetVenn, VennDiagram } from '../components/VennDiagram.jsx';
import { sound } from '../utils/sound.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const CASES = [
  {
    id: 'c1',
    level: 'Easy Case',
    title: 'Case 1: The Classroom Survey',
    story: 'In a classroom, 20 students like Mathematics, 15 like Science, and 5 like BOTH subjects.',
    question: 'How many students like Mathematics OR Science (at least one)?',
    options: ['35 students', '30 students', '25 students', '40 students'],
    correct: 1,
    hint: 'Use the formula n(M ∪ S) = n(M) + n(S) − n(M ∩ S).',
    steps: [
      'n(M) = 20, n(S) = 15, n(M ∩ S) = 5.',
      'Only Math = 20 − 5 = 15. Only Science = 15 − 5 = 10.',
      'n(M ∪ S) = 20 + 15 − 5 = 30 students!',
    ],
    visual: { type: 'two', labelA: 'Math', labelB: 'Science', onlyA: ['15'], both: ['5'], onlyB: ['10'], outside: [] },
  },
  {
    id: 'c2',
    level: 'Medium Case',
    title: 'Case 2: The Missing Overlap Clue',
    story: 'In the Starlight Club of 32 kids, 20 play Soccer, 18 play Cricket, and EVERY kid plays at least one sport.',
    question: 'How many kids play BOTH Soccer and Cricket?',
    options: ['2 kids', '6 kids', '12 kids', '38 kids'],
    correct: 1,
    hint: 'Add 20 + 18 first, then compare that total with 32!',
    steps: [
      'n(S ∪ C) = 32, n(S) = 20, n(C) = 18.',
      '32 = 20 + 18 − both  ⇒  32 = 38 − both.',
      'both = 38 − 32 = 6 kids play BOTH sports!',
    ],
    visual: { type: 'two', labelA: 'Soccer', labelB: 'Cricket', onlyA: ['14'], both: ['6'], onlyB: ['12'], outside: [] },
  },
  {
    id: 'c3',
    level: 'Medium Case',
    title: 'Case 3: Only One Drink Clue',
    story: 'At the Mystery Café, 28 guests ordered Tea, 22 ordered Cocoa, and 9 ordered BOTH drinks.',
    question: 'How many guests ordered ONLY Tea (not Cocoa)?',
    options: ['28 guests', '19 guests', '13 guests', '37 guests'],
    correct: 1,
    hint: 'Subtract the people who ordered BOTH from the Tea circle total!',
    steps: [
      'Total Tea = 28. Both Tea & Cocoa = 9.',
      'Only Tea = n(T) − n(T ∩ C) = 28 − 9 = 19 guests!',
    ],
    visual: { type: 'two', labelA: 'Tea', labelB: 'Cocoa', onlyA: ['19'], both: ['9'], onlyB: ['13'], outside: [] },
  },
  {
    id: 'c4',
    level: 'Advanced 3-Set Case',
    title: 'Case 4: The Grand Festival Mystery',
    story:
      'Look at the 3-circle Venn clue showing students who joined Music, Art, and Sports. Each number shows the exact count in that region (3 students joined all three!).',
    question: 'How many students joined AT LEAST ONE club in total?',
    options: ['15 students', '20 students', '24 students', '17 students'],
    correct: 1,
    hint: 'Every single region is already separated—just add all 7 numbers together!',
    steps: [
      'Only one club: 4 (Music) + 3 (Art) + 5 (Sports) = 12.',
      'Exactly two clubs: 2 (M∩A) + 1 (A∩S) + 2 (M∩S) = 5.',
      'All three clubs: 3 (center gold circle).',
      'Grand total = 12 + 5 + 3 = 20 students!',
    ],
    visual: { type: 'three', counts: { a: 4, b: 3, c: 5, ab: 2, bc: 1, ac: 2, abc: 3 } },
  },
];

export default function World6DetectiveGame({ onComplete }) {
  const { awardPoints } = useGame();
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [picked, setPicked] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const c = CASES[idx];

  const handleSelect = (optIdx) => {
    if (solved) return;
    setPicked(optIdx);
    if (optIdx === c.correct) {
      sound.correct();
      setSolved(true);
      awardPoints(20, 12);
    } else {
      sound.wrong();
      setMistakes((m) => m + 1);
    }
  };

  const next = () => {
    sound.click();
    if (idx + 1 < CASES.length) {
      setIdx((i) => i + 1);
      setSolved(false);
      setPicked(null);
      setShowHint(false);
    } else {
      const score = Math.max(65, 100 - mistakes * 8);
      onComplete(score);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className="section-badge" style={{ marginBottom: 0, background: '#1E293B', color: '#22D3EE' }}>
          <Search size={14} /> {c.level} • Case {idx + 1} / {CASES.length}
        </span>
        <span className="math-pill">Formula: n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</span>
      </div>

      <div
        style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #312E81 100%)',
          color: '#FFFFFF',
          borderRadius: '24px',
          padding: '22px',
          border: '2.5px solid #22D3EE',
        }}
      >
        <h3 style={{ color: '#22D3EE', fontSize: '1.35rem', marginBottom: '6px' }}>{c.title}</h3>
        <p style={{ fontSize: '1.03rem', opacity: 0.94, marginBottom: '10px' }}>{c.story}</p>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', color: '#FFD65A' }}>
          ❓ {c.question}
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'center' }}>
        <div>
          {c.visual.type === 'two' ? (
            <VennDiagram
              labelA={c.visual.labelA}
              labelB={c.visual.labelB}
              highlight={solved ? 'union' : 'none'}
              placements={
                solved
                  ? { onlyA: c.visual.onlyA, both: c.visual.both, onlyB: c.visual.onlyB, outside: [] }
                  : { onlyA: ['?'], both: ['?'], onlyB: ['?'], outside: [] }
              }
              activeHighlightLabel={solved ? 'Case Clue Revealed!' : 'Solve to reveal exact region counts'}
              height={250}
            />
          ) : (
            <ThreeSetVenn counts={c.visual.counts} />
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {c.options.map((opt, optIdx) => {
            const cls = solved && optIdx === c.correct
              ? 'option-btn correct'
              : picked === optIdx && optIdx !== c.correct
                ? 'option-btn wrong'
                : 'option-btn';
            return (
              <button key={opt} className={cls} onClick={() => handleSelect(optIdx)} disabled={solved}>
                {solved && optIdx === c.correct ? <CheckCircle2 size={18} /> : <span style={{ fontWeight: 800 }}>{String.fromCharCode(65 + optIdx)}.</span>}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      {picked !== null && !solved && (
        <div className="feedback-banner error" role="alert">
          <AlertCircle size={20} />
          <span>Not quite right, Detective! Check the clue again or tap Hint for the formula tip.</span>
        </div>
      )}

      {showHint && !solved && (
        <div className="feedback-banner hint">
          <Lightbulb size={20} />
          <span>Clue Hint: {c.hint}</span>
        </div>
      )}

      {solved && (
        <div className="feedback-banner success" role="status" style={{ flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={20} />
            <strong>Case Solved! Step-by-Step Solution:</strong>
          </div>
          <ol style={{ margin: '6px 0 0 18px', padding: 0 }}>
            {c.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)} disabled={solved}>
          <Lightbulb size={15} /> {showHint ? 'Hide Clue Hint' : 'Reveal Clue Hint'}
        </button>
        {solved && (
          <button className="btn btn-gold glow" onClick={next}>
            {idx + 1 < CASES.length ? (
              <>Next Mystery Case <ArrowRight size={16} /></>
            ) : (
              <>Claim Detective Badge! <ArrowRight size={16} /></>
            )}
          </button>
        )}
      </div>

      <SettiMascot
        compact
        mood={solved ? 'celebrate' : 'detective'}
        message={
          solved
            ? 'Brilliant detective work! Look how easy the Venn diagram makes every word problem!'
            : 'Read every number carefully—always ask whether the overlap was counted twice!'
        }
      />
    </div>
  );
}

