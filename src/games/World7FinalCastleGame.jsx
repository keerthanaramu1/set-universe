import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Lightbulb, ArrowRight, Crown } from 'lucide-react';
import { VennDiagram } from '../components/VennDiagram.jsx';
import { sound } from '../utils/sound.js';
import { useGame } from '../context/GameContext.jsx';
import SettiMascot from '../components/SettiMascot.jsx';

const QUESTIONS = [
  {
    type: 'mcq',
    topic: 'Set Identification (W1)',
    question: 'Which of these is a well-defined set?',
    options: [
      'The 5 best video games',
      'Prime numbers less than 15',
      'Tall students in school',
      'Most exciting movies',
    ],
    correct: 1,
    hint: 'Choose the collection where everyone gets the exact same list.',
    explain: 'Prime numbers less than 15 are always { 2, 3, 5, 7, 11, 13 }.',
  },
  {
    type: 'mcq',
    topic: 'Set Types (W2)',
    question: 'Sets X = { a, e, i } and Y = { 1, 2, 3 } have the same count but different elements. They are:',
    options: ['Equal sets', 'Empty sets', 'Equivalent & Disjoint sets', 'Singleton sets'],
    correct: 2,
    hint: 'n(X) = 3 and n(Y) = 3, and they share zero common items!',
    explain: 'Same cardinality → Equivalent. Zero shared elements → Disjoint!',
  },
  {
    type: 'fill',
    topic: 'Symbols & Notation (W3)',
    question: 'Fill in the blank: If A = { 2, 4, 6, 8 }, then 5 ___ A.',
    options: ['∈', '∉', '⊆', '∪'],
    correct: 1,
    hint: 'Look for the number 5 inside { 2, 4, 6, 8 }.',
    explain: '5 is not in A, so 5 ∉ A!',
  },
  {
    type: 'venn',
    topic: 'Venn Diagram (W4)',
    question: 'Look at the highlighted overlap region. Which operation does it show?',
    highlight: 'intersection',
    options: ['A ∪ B (Union)', 'A ∩ B (Intersection)', 'A − B (Difference)', "A′ (Complement)"],
    correct: 1,
    hint: 'Only the middle lens shared by BOTH circles is glowing!',
    explain: 'The overlap is A ∩ B (Intersection).',
  },
  {
    type: 'mcq',
    topic: 'Set Operations (W5)',
    question: 'Given A = { 1, 2, 3, 4 } and B = { 3, 4, 5 }, what is A − B?',
    options: ['{ 3, 4 }', '{ 1, 2 }', '{ 5 }', '{ 1, 2, 3, 4, 5 }'],
    correct: 1,
    hint: 'Start with A and take away anything that also appears in B.',
    explain: 'Remove 3 and 4 from A → A − B = { 1, 2 }.',
  },
  {
    type: 'mcq',
    topic: 'Complement (W5)',
    question: 'If U = { 1, 2, 3, 4, 5, 6 } and A = { 1, 3, 5 }, what is A′?',
    options: ['{ 1, 3, 5 }', '{ 2, 4, 6 }', '∅', '{ 1, 2, 3, 4, 5, 6 }'],
    correct: 1,
    hint: 'Pick all elements of U that are NOT in A.',
    explain: 'A′ = { 2, 4, 6 }!',
  },
  {
    type: 'word',
    topic: 'Word Problem (W6)',
    question: 'In a class, 25 like Art, 18 like Music, and 8 like both. How many like Art OR Music?',
    options: ['43', '35', '51', '27'],
    correct: 1,
    hint: 'n(A ∪ M) = 25 + 18 − 8.',
    explain: '25 + 18 − 8 = 35 students!',
  },
];

export default function World7FinalCastleGame({ onComplete }) {
  const { awardPoints } = useGame();
  const [idx, setIdx] = useState(0);
  const [scoreCount, setScoreCount] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const q = QUESTIONS[idx];
  const isRight = picked === q.correct;

  const choose = (optIdx) => {
    if (answered) return;
    setPicked(optIdx);
    setAnswered(true);
    if (optIdx === q.correct) {
      sound.correct();
      setScoreCount((s) => s + 1);
      awardPoints(20, 15);
    } else {
      sound.wrong();
    }
  };

  const next = () => {
    sound.click();
    if (idx + 1 < QUESTIONS.length) {
      setIdx((i) => i + 1);
      setPicked(null);
      setAnswered(false);
      setShowHint(false);
    } else {
      const percent = Math.round((scoreCount / QUESTIONS.length) * 100);
      onComplete(Math.max(percent, 60));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className="section-badge" style={{ marginBottom: 0, background: '#FFFBEB', color: '#8A5D00' }}>
          <Crown size={14} /> Final Master Challenge • Q{idx + 1} / {QUESTIONS.length}
        </span>
        <span className="math-pill">Correct: {scoreCount} / {QUESTIONS.length}</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${((idx + (answered ? 1 : 0)) / QUESTIONS.length) * 100}%` }} />
      </div>

      <div
        style={{
          background: 'linear-gradient(135deg, #4C1D95 0%, #7545D9 65%, #D97706 100%)',
          color: '#FFFFFF',
          borderRadius: '24px',
          padding: '24px',
        }}
      >
        <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFD65A', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          {q.topic}
        </div>
        <h3 style={{ color: '#FFFFFF', fontSize: '1.35rem', marginTop: '6px' }}>{q.question}</h3>
      </div>

      {q.type === 'venn' && (
        <VennDiagram highlight={q.highlight} activeHighlightLabel="Which operation is this?" height={230} />
      )}

      <div className="option-grid">
        {q.options.map((opt, optIdx) => {
          let cls = 'option-btn';
          if (answered && optIdx === q.correct) cls += ' correct';
          else if (answered && optIdx === picked && !isRight) cls += ' wrong';
          return (
            <button key={opt} className={cls} onClick={() => choose(optIdx)} disabled={answered}>
              {answered && optIdx === q.correct && <CheckCircle2 size={18} />}
              {answered && optIdx === picked && !isRight && <AlertCircle size={18} />}
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`feedback-banner ${isRight ? 'success' : 'error'}`} role="alert">
          {isRight ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>
            {isRight ? 'Masterful! ' : 'Good try! '}
            {q.explain}
          </span>
        </div>
      )}

      {showHint && !answered && (
        <div className="feedback-banner hint">
          <Lightbulb size={20} />
          <span>Hint: {q.hint}</span>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <button className="btn btn-secondary btn-sm" onClick={() => setShowHint((h) => !h)} disabled={answered}>
          <Lightbulb size={15} /> {showHint ? 'Hide Hint' : 'Hint'}
        </button>
        {answered && (
          <button className="btn btn-gold glow" onClick={next}>
            {idx + 1 < QUESTIONS.length ? (
              <>Next Final Question <ArrowRight size={16} /></>
            ) : (
              <>Unlock Grand Treasury & Certificate! <ArrowRight size={16} /></>
            )}
          </button>
        )}
      </div>

      <SettiMascot
        compact
        mood={answered ? (isRight ? 'celebrate' : 'encourage') : 'magic'}
        message={
          answered
            ? isRight
              ? 'Yes!! You are SO close to becoming a Set Universe Master!'
              : "Keep going! Every question helps lock the knowledge in forever!"
            : 'Take a deep breath and use everything you mastered across all 6 worlds!'
        }
      />
    </div>
  );
}

