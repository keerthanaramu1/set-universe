import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Lightbulb, RotateCcw, ArrowRight } from 'lucide-react';
import { VennDiagram } from '../components/VennDiagram.jsx';
import { classifyVennRegion } from '../utils/setMath.js';
import { sound } from '../utils/sound.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const ROUNDS = [
  {
    title: 'Round 1: Overlapping Number Sets',
    labelU: 'U',
    labelA: 'A',
    labelB: 'B',
    U: ['1', '2', '3', '4', '5', '6', '7'],
    A: ['1', '2', '3', '4'],
    B: ['3', '4', '5', '6'],
    disjoint: false,
    hint: '3 and 4 appear in BOTH A and B (middle). 7 is in neither circle (outside U)!',
  },
  {
    title: 'Round 2: Sports & Music Clubs',
    labelU: 'U',
    labelA: 'Sports',
    labelB: 'Music',
    U: ['Al', 'Bo', 'Cy', 'Di', 'Ev', 'Fi'],
    A: ['Al', 'Bo', 'Cy'],
    B: ['Cy', 'Di', 'Ev'],
    disjoint: false,
    hint: 'Cy is in BOTH clubs! Fi is in neither club (outside circles).',
  },
  {
    title: 'Round 3: Disjoint Odd & Even Sets',
    labelU: 'U',
    labelA: 'Odd',
    labelB: 'Even',
    U: ['1', '2', '3', '4', '5', '6', '0'],
    A: ['1', '3', '5'],
    B: ['2', '4', '6'],
    disjoint: true,
    hint: 'These sets share nothing—so the circles are separate! Where does 0 go?',
  },
];

export default function World4VennValleyGame({ onComplete }) {
  const { awardPoints } = useGame();
  const [roundIdx, setRoundIdx] = useState(0);
  const [placements, setPlacements] = useState({ onlyA: [], both: [], onlyB: [], outside: [] });
  const [selectedChip, setSelectedChip] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const round = ROUNDS[roundIdx];
  const allPlaced = [...placements.onlyA, ...placements.both, ...placements.onlyB, ...placements.outside];
  const pool = round.U.filter((x) => !allPlaced.includes(x));
  const roundDone = pool.length === 0;

  const placeItem = (item, region) => {
    if (!item || allPlaced.includes(item)) return;
    if (round.disjoint && region === 'both') {
      sound.wrong();
      setFeedback({ type: 'error', text: 'Disjoint sets have NO overlapping region!' });
      return;
    }
    const correctRegion = classifyVennRegion(item, round.A, round.B);
    if (region === correctRegion) {
      sound.correct();
      setPlacements((prev) => ({
        ...prev,
        [region]: [...prev[region], item],
      }));
      setSelectedChip(null);
      awardPoints(10, 5);
      const niceLabel =
        region === 'onlyA'
          ? `${round.labelA} only`
          : region === 'onlyB'
            ? `${round.labelB} only`
            : region === 'both'
              ? 'the intersection (both)'
              : 'outside both circles (in U)';
      setFeedback({ type: 'success', text: `Perfect! "${item}" belongs in ${niceLabel}.` });
    } else {
      sound.wrong();
      setMistakes((m) => m + 1);
      const inA = round.A.includes(item);
      const inB = round.B.includes(item);
      setFeedback({
        type: 'error',
        text: `Check "${item}" again! Is it in ${round.labelA}? ${inA ? 'Yes' : 'No'}. Is it in ${round.labelB}? ${inB ? 'Yes' : 'No'}.`,
      });
    }
  };

  const next = () => {
    sound.click();
    if (roundIdx + 1 < ROUNDS.length) {
      setRoundIdx((i) => i + 1);
      setPlacements({ onlyA: [], both: [], onlyB: [], outside: [] });
      setSelectedChip(null);
      setFeedback(null);
      setShowHint(false);
    } else {
      const total = ROUNDS.reduce((s, r) => s + r.U.length, 0);
      const score = Math.max(60, Math.round(((total - Math.min(mistakes, 5)) / total) * 100));
      onComplete(score);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className="section-badge" style={{ marginBottom: 0, background: '#ECFEFF', color: '#0E7490' }}>
          🔮 The Venn Valley Puzzle • Round {roundIdx + 1} / {ROUNDS.length}
        </span>
        <span className="math-pill">Placed: {allPlaced.length} / {round.U.length}</span>
      </div>

      <h3 style={{ fontSize: '1.35rem' }}>{round.title}</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <span className="math-pill">U = &#123; {round.U.join(', ')} &#125;</span>
        <span className="math-pill" style={{ borderColor: '#7545D9' }}>{round.labelA} = &#123; {round.A.join(', ')} &#125;</span>
        <span className="math-pill" style={{ borderColor: '#0EA5E9' }}>{round.labelB} = &#123; {round.B.join(', ')} &#125;</span>
      </div>

      {/* Pool */}
      <div>
        <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#7545D9', marginBottom: '6px' }}>
          Step 1: Drag an element onto the diagram OR tap an element, then tap a region button!
        </div>
        <div className="item-pool">
          {pool.length === 0 ? (
            <span style={{ color: '#1F8A4E', fontWeight: 800 }}>Every element is placed in its exact home!</span>
          ) : (
            pool.map((item) => (
              <button
                key={item}
                className={`token-chip ${selectedChip === item ? 'selected' : ''}`}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', item)}
                onClick={() => {
                  sound.click();
                  setSelectedChip(selectedChip === item ? null : item);
                }}
              >
                {item}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Quick accessible tap buttons for placing selected element */}
      {selectedChip && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', background: '#FFF9E0', padding: '12px', borderRadius: '16px', border: '2px solid #FFD65A' }}>
          <strong style={{ color: '#7A5400', fontSize: '0.9rem' }}>Place &ldquo;{selectedChip}&rdquo; into:</strong>
          <button className="btn btn-primary btn-sm" onClick={() => placeItem(selectedChip, 'onlyA')}>
            {round.labelA} only
          </button>
          {!round.disjoint && (
            <button className="btn btn-gold btn-sm" onClick={() => placeItem(selectedChip, 'both')}>
              Both (Overlap)
            </button>
          )}
          <button className="btn btn-sm" style={{ background: '#0EA5E9', color: '#fff' }} onClick={() => placeItem(selectedChip, 'onlyB')}>
            {round.labelB} only
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => placeItem(selectedChip, 'outside')}>
            Outside (U)
          </button>
        </div>
      )}

      {/* Interactive SVG Venn Diagram */}
      <VennDiagram
        labelU={round.labelU}
        labelA={round.labelA}
        labelB={round.labelB}
        disjoint={round.disjoint}
        placements={placements}
        interactive
        selectedChip={selectedChip}
        onRegionClick={(region) => selectedChip && placeItem(selectedChip, region)}
        onRegionDrop={(item, region) => placeItem(item, region)}
        height={310}
      />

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

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)}>
            <Lightbulb size={15} /> {showHint ? 'Hide Hint' : 'Hint'}
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setPlacements({ onlyA: [], both: [], onlyB: [], outside: [] });
              setSelectedChip(null);
              setFeedback(null);
            }}
            disabled={roundDone}
          >
            <RotateCcw size={15} /> Reset
          </button>
        </div>

        {roundDone && (
          <button className="btn btn-gold" onClick={next}>
            {roundIdx + 1 < ROUNDS.length ? (
              <>Next Venn Puzzle <ArrowRight size={16} /></>
            ) : (
              <>Claim Venn Valley Treasure! <ArrowRight size={16} /></>
            )}
          </button>
        )}
      </div>

      <SettiMascot
        compact
        mood={roundDone ? 'celebrate' : 'happy'}
        message={
          roundDone
            ? 'Every element landed in the exact right circle region!'
            : 'Check BOTH sets for each element—if it is in both, put it right in the glowing middle!'
        }
      />
    </div>
  );
}

