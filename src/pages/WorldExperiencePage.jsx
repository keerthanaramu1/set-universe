import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Lock,
  Sparkles,
  Award,
} from 'lucide-react';
import { getWorldById, LESSON_STEPS } from '../data/worlds.js';
import { useGame } from '../context/GameContext.jsx';
import { sound } from '../utils/sound.js';
import SettiMascot from '../components/SettiMascot.jsx';
import { VennDiagram } from '../components/VennDiagram.jsx';
import RewardModal from '../components/RewardModal.jsx';
import CertificateModal from '../components/CertificateModal.jsx';

import World1SortingGame from '../games/World1SortingGame.jsx';
import World2MatchBoxGame from '../games/World2MatchBoxGame.jsx';
import World3SymbolDoorGame from '../games/World3SymbolDoorGame.jsx';
import World4VennValleyGame from '../games/World4VennValleyGame.jsx';
import World5OperationsGame from '../games/World5OperationsGame.jsx';
import World6DetectiveGame from '../games/World6DetectiveGame.jsx';
import World7FinalCastleGame from '../games/World7FinalCastleGame.jsx';

function VisualDemoSection({ world }) {
  const [tested, setTested] = useState({});
  const [activeRune, setActiveRune] = useState(null);
  const [vennMode, setVennMode] = useState('onlyA');
  const [opMode, setOpMode] = useState('union');
  const [mathCount, setMathCount] = useState(20);
  const [sciCount, setSciCount] = useState(15);
  const [bothCount, setBothCount] = useState(5);

  const demo = world.visualDemo;

  if (demo.type === 'well-defined') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ fontWeight: 700, color: '#5C5477' }}>{demo.prompt}</p>
        <div className="grid-2" style={{ gap: '12px' }}>
          {demo.items.map((item) => {
            const revealed = Boolean(tested[item.id]);
            return (
              <button
                key={item.id}
                onClick={() => {
                  sound.click();
                  setTested((prev) => ({ ...prev, [item.id]: true }));
                }}
                style={{
                  textAlign: 'left',
                  padding: '16px',
                  borderRadius: '20px',
                  background: revealed ? (item.isSet ? '#E8FBF0' : '#FFF0F3') : '#FFFFFF',
                  border: `2.5px solid ${revealed ? (item.isSet ? '#56C785' : '#FF819B') : '#DDD6FE'}`,
                }}
              >
                <div style={{ fontSize: '1.7rem', marginBottom: '4px' }}>{item.icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#39216F' }}>
                  {item.label}
                </div>
                {revealed ? (
                  <div style={{ marginTop: '6px', fontSize: '0.88rem', fontWeight: 800, color: item.isSet ? '#155E37' : '#96223C' }}>
                    {item.isSet ? '✅ ' : '❌ '}
                    {item.reason}
                  </div>
                ) : (
                  <div style={{ marginTop: '6px', fontSize: '0.82rem', color: '#7545D9', fontWeight: 700 }}>
                    Tap to test if it is a set →
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (demo.type === 'magic-boxes') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ fontWeight: 700, color: '#5C5477' }}>{demo.prompt}</p>
        <div className="grid-2" style={{ gap: '12px' }}>
          {demo.items.map((box) => {
            const open = Boolean(tested[box.id]);
            return (
              <button
                key={box.id}
                onClick={() => {
                  sound.click();
                  setTested((prev) => ({ ...prev, [box.id]: true }));
                }}
                style={{
                  textAlign: 'left',
                  padding: '16px',
                  borderRadius: '20px',
                  background: open ? '#FFF7E6' : '#FFFFFF',
                  border: `2.5px solid ${open ? '#FFA64D' : '#DDD6FE'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'var(--font-display)', color: '#39216F' }}>
                    {open ? '🔓' : '📦'} {box.title}
                  </strong>
                  <span className="math-pill">{box.contents}</span>
                </div>
                {open ? (
                  <div style={{ marginTop: '8px' }}>
                    <div style={{ fontWeight: 800, color: '#C25E00' }}>Type: {box.type}</div>
                    <div style={{ fontSize: '0.88rem', color: '#5C5477' }}>{box.note}</div>
                  </div>
                ) : (
                  <div style={{ marginTop: '8px', fontSize: '0.82rem', color: '#7545D9', fontWeight: 700 }}>
                    Tap to open box & reveal Set Type →
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (demo.type === 'symbol-decoder') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{ fontWeight: 700, color: '#5C5477' }}>{demo.prompt}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {demo.symbols.map((s) => (
            <button
              key={s.symbol}
              className={`token-chip ${activeRune?.symbol === s.symbol ? 'selected' : ''}`}
              style={{ fontSize: '1.35rem', padding: '12px 20px' }}
              onClick={() => {
                sound.click();
                setActiveRune(s);
              }}
            >
              {s.symbol}
            </button>
          ))}
        </div>
        {activeRune ? (
          <div className="math-formula-box" style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '1.5rem', color: '#FFD65A' }}>
              {activeRune.symbol} — {activeRune.name}
            </div>
            <p style={{ marginTop: '6px', fontSize: '1rem', fontFamily: 'var(--font-body)', opacity: 0.95 }}>
              {activeRune.meaning}
            </p>
            <div style={{ marginTop: '8px', fontSize: '0.96rem', color: '#99F6E4' }}>
              Example: {activeRune.example}
            </div>
          </div>
        ) : (
          <div className="feedback-banner info">
            <Sparkles size={19} />
            <span>Tap any magical symbol rune above to decode its meaning!</span>
          </div>
        )}
      </div>
    );
  }

  if (demo.type === 'venn-explorer') {
    const modes = [
      { id: 'onlyA', label: 'A only: { 1, 2 }' },
      { id: 'both', label: 'Overlap (Both): { 3, 4 }' },
      { id: 'onlyB', label: 'B only: { 5, 6 }' },
      { id: 'outside', label: 'Outside U: { 7 }' },
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{ fontWeight: 700, color: '#5C5477' }}>{demo.prompt}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {modes.map((m) => (
            <button
              key={m.id}
              className={`btn btn-sm ${vennMode === m.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => {
                sound.click();
                setVennMode(m.id);
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
        <VennDiagram
          highlight={vennMode}
          placements={{ onlyA: ['1', '2'], both: ['3', '4'], onlyB: ['5', '6'], outside: ['7'] }}
          activeHighlightLabel={modes.find((m) => m.id === vennMode)?.label}
          height={290}
        />
      </div>
    );
  }

  if (demo.type === 'operations-lab') {
    const ops = [
      { id: 'union', label: 'A ∪ B (Union)', result: '{ 1, 2, 3, 4, 5 }' },
      { id: 'intersection', label: 'A ∩ B (Intersection)', result: '{ 3 }' },
      { id: 'diffAB', label: 'A − B (Difference)', result: '{ 1, 2 }' },
      { id: 'diffBA', label: 'B − A (Difference)', result: '{ 4, 5 }' },
      { id: 'compA', label: "A′ (Complement)", result: '{ 4, 5, 6 }' },
    ];
    const current = ops.find((o) => o.id === opMode);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{ fontWeight: 700, color: '#5C5477' }}>{demo.prompt}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {ops.map((o) => (
            <button
              key={o.id}
              className={`btn btn-sm ${opMode === o.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => {
                sound.click();
                setOpMode(o.id);
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
        <VennDiagram
          highlight={opMode}
          placements={{ onlyA: ['1', '2'], both: ['3'], onlyB: ['4', '5'], outside: ['6'] }}
          activeHighlightLabel={`${current.label} = ${current.result}`}
          height={290}
        />
      </div>
    );
  }

  if (demo.type === 'detective-formula') {
    const safeBoth = Math.min(bothCount, mathCount, sciCount);
    const onlyM = mathCount - safeBoth;
    const onlyS = sciCount - safeBoth;
    const unionTotal = mathCount + sciCount - safeBoth;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{ fontWeight: 700, color: '#5C5477' }}>{demo.prompt}</p>
        <div className="grid-3" style={{ gap: '12px' }}>
          <label className="card" style={{ padding: '14px' }}>
            <strong style={{ color: '#7545D9' }}>Like Math n(M): {mathCount}</strong>
            <input type="range" min="5" max="30" value={mathCount} onChange={(e) => setMathCount(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label className="card" style={{ padding: '14px' }}>
            <strong style={{ color: '#0284C7' }}>Like Science n(S): {sciCount}</strong>
            <input type="range" min="5" max="30" value={sciCount} onChange={(e) => setSciCount(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label className="card" style={{ padding: '14px' }}>
            <strong style={{ color: '#D97706' }}>Like Both n(M∩S): {safeBoth}</strong>
            <input type="range" min="0" max={Math.min(mathCount, sciCount)} value={safeBoth} onChange={(e) => setBothCount(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        </div>
        <VennDiagram
          labelA="Math"
          labelB="Science"
          highlight="union"
          placements={{ onlyA: [String(onlyM)], both: [String(safeBoth)], onlyB: [String(onlyS)], outside: [] }}
          activeHighlightLabel={`n(M ∪ S) = ${mathCount} + ${sciCount} − ${safeBoth} = ${unionTotal}`}
          height={250}
        />
      </div>
    );
  }

  return (
    <div className="grid-3" style={{ gap: '12px' }}>
      {[
        { title: 'Sets & Forms', desc: '{ 2, 4, 6 } — well-defined, distinct elements!' },
        { title: '7 Set Types', desc: 'Empty, Singleton, Finite, Infinite, Equal, Equivalent, Disjoint.' },
        { title: 'Core Symbols', desc: '∈, ∉, ⊆, ⊂, U, ∅, n(A).' },
        { title: 'Venn Regions', desc: 'Only A, Both, Only B, and Outside (U).' },
        { title: '4 Operations', desc: '∪ Union, ∩ Intersection, − Difference, A′ Complement.' },
        { title: 'Master Formula', desc: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).' },
      ].map((c) => (
        <div key={c.title} className="card card-soft" style={{ padding: '16px' }}>
          <h4 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>{c.title}</h4>
          <p style={{ fontSize: '0.88rem', color: '#5C5477' }}>{c.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default function WorldExperiencePage({ worldId, onBackMap, onOpenWorld, initialStep = 'story' }) {
  const world = getWorldById(worldId);
  const { state, completeStep, completeWorld, awardPoints, isWorldCompleted } = useGame();
  const [step, setStep] = useState(initialStep);
  const [revealedExamples, setRevealedExamples] = useState({});
  const [checkIdx, setCheckIdx] = useState(0);
  const [checkSolved, setCheckSolved] = useState({});
  const [checkPicked, setCheckPicked] = useState(null);
  const [checkHint, setCheckHint] = useState(false);
  const [rewardState, setRewardState] = useState(null);
  const [showCert, setShowCert] = useState(false);

  useEffect(() => {
    setStep(initialStep);
    setRevealedExamples({});
    setCheckIdx(0);
    setCheckSolved({});
    setCheckPicked(null);
    setCheckHint(false);
    setRewardState(null);
  }, [worldId, initialStep]);

  if (!world) return null;

  const wp = state.worldProgress[world.id] || { completedSteps: [], starsEarned: 0 };
  const worldDone = isWorldCompleted(world.id);
  const allChecksDone = world.quickCheck.every((q) => checkSolved[q.id]);
  const gameUnlocked = worldDone || wp.completedSteps.includes('check') || allChecksDone;

  const goStep = (nextStep) => {
    if (nextStep === 'game' && !gameUnlocked) return;
    sound.click();
    completeStep(world.id, step);
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckOption = (q, optIdx) => {
    if (checkSolved[q.id]) return;
    setCheckPicked(optIdx);
    if (optIdx === q.correct) {
      sound.correct();
      awardPoints(10, 5);
      const updated = { ...checkSolved, [q.id]: true };
      setCheckSolved(updated);
      if (world.quickCheck.every((item) => updated[item.id])) {
        completeStep(world.id, 'check');
      }
    } else {
      sound.wrong();
    }
  };

  const handleGameComplete = (scorePercent) => {
    const starsEarned = scorePercent >= 90 ? 3 : scorePercent >= 70 ? 2 : 1;
    completeWorld(world.id, scorePercent, world.rewardId);
    setRewardState({ scorePercent, starsEarned });
    setStep('reward');
  };

  const renderGame = () => {
    switch (world.id) {
      case 1: return <World1SortingGame onComplete={handleGameComplete} />;
      case 2: return <World2MatchBoxGame onComplete={handleGameComplete} />;
      case 3: return <World3SymbolDoorGame onComplete={handleGameComplete} />;
      case 4: return <World4VennValleyGame onComplete={handleGameComplete} />;
      case 5: return <World5OperationsGame onComplete={handleGameComplete} />;
      case 6: return <World6DetectiveGame onComplete={handleGameComplete} />;
      case 7: return <World7FinalCastleGame onComplete={handleGameComplete} />;
      default: return null;
    }
  };

  const currentQ = world.quickCheck[checkIdx];
  const currentQSolved = Boolean(currentQ && checkSolved[currentQ.id]);

  return (
    <div>
      {/* Top World Header */}
      <div
        style={{
          background: world.theme.gradient,
          color: '#FFFFFF',
          borderRadius: '28px',
          padding: '24px 26px',
          marginBottom: '18px',
          boxShadow: '0 14px 34px rgba(57, 33, 111, 0.2)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <button className="btn btn-glass btn-sm" onClick={onBackMap}>
            <ArrowLeft size={15} /> Adventure Map
          </button>
          <span className="world-num-pill">
            World {world.id} of 7 • {worldDone ? '✅ Completed' : 'Active Quest'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '14px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '3.2rem' }} aria-hidden="true">{world.icon}</span>
          <div>
            <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>{world.name}</h1>
            <p style={{ fontWeight: 700, opacity: 0.94 }}>
              Topic: {world.topic} • Reward: {world.rewardIcon} {world.rewardName}
            </p>
          </div>
        </div>
      </div>

      {/* 8-Stage Learning Stepper */}
      <nav className="lesson-stepper" aria-label="World lesson sequence">
        {LESSON_STEPS.map((s) => {
          const isDone = worldDone || wp.completedSteps.includes(s.id) || (s.id === 'check' && allChecksDone);
          const isLocked = s.id === 'game' && !gameUnlocked;
          const isRewardLocked = s.id === 'reward' && !worldDone && !rewardState;
          const locked = isLocked || isRewardLocked;
          return (
            <button
              key={s.id}
              className={`step-chip ${step === s.id ? 'active' : isDone ? 'done' : locked ? 'locked' : ''}`}
              disabled={locked}
              onClick={() => !locked && goStep(s.id)}
              title={isLocked ? 'Pass the Quick Check first to unlock Game Time!' : s.label}
            >
              <span>{locked ? '🔒' : isDone && step !== s.id ? '✅' : s.icon}</span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Main Step Body */}
      <div className="card card-elevated" style={{ minHeight: '360px' }}>
        {step === 'story' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <span className="section-badge" style={{ alignSelf: 'flex-start' }}>📖 Step 1: Story Introduction</span>
            <h2 style={{ fontSize: '1.8rem' }}>{world.story.title}</h2>
            <p style={{ fontSize: '1.12rem', color: '#29243D', lineHeight: 1.7 }}>{world.story.text}</p>
            <SettiMascot mood="excited" message={world.story.settiQuote} />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary btn-lg" onClick={() => goStep('concept')}>
                Learn the Concept <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 'concept' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <span className="section-badge" style={{ alignSelf: 'flex-start' }}>💡 Step 2: Concept Explanation</span>
            <h2 style={{ fontSize: '1.75rem' }}>Understand {world.topic}</h2>
            <div className="grid-2" style={{ gap: '14px' }}>
              {world.concepts.map((c) => (
                <div key={c.title} className="card card-soft" style={{ borderColor: `${world.theme.primary}33` }}>
                  <div style={{ fontSize: '2rem', marginBottom: '6px' }} aria-hidden="true">{c.icon}</div>
                  <h3 style={{ fontSize: '1.18rem', marginBottom: '6px' }}>{c.title}</h3>
                  <p style={{ color: '#29243D', whiteSpace: 'pre-line', marginBottom: '10px', fontSize: '0.96rem' }}>
                    {c.text}
                  </p>
                  <div
                    style={{
                      background: '#F2EDFF',
                      padding: '8px 12px',
                      borderRadius: '12px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.92rem',
                      color: '#39216F',
                    }}
                  >
                    {c.example}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <button className="btn btn-secondary" onClick={() => goStep('story')}>
                <ArrowLeft size={16} /> Back to Story
              </button>
              <button className="btn btn-primary btn-lg" onClick={() => goStep('visual')}>
                See It Visually <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 'visual' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <span className="section-badge" style={{ alignSelf: 'flex-start' }}>🔮 Step 3: Visual Demonstration</span>
            <h2 style={{ fontSize: '1.75rem' }}>Explore Visually</h2>
            <VisualDemoSection world={world} />
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <button className="btn btn-secondary" onClick={() => goStep('concept')}>
                <ArrowLeft size={16} /> Concept Cards
              </button>
              <button className="btn btn-primary btn-lg" onClick={() => goStep('examples')}>
                Worked Examples <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 'examples' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <span className="section-badge" style={{ alignSelf: 'flex-start' }}>✏️ Step 4: Worked Examples</span>
            <h2 style={{ fontSize: '1.75rem' }}>Step-by-Step Examples</h2>
            {world.examples.map((ex, i) => {
              const shown = Boolean(revealedExamples[i]);
              return (
                <div key={ex.title} className="card card-soft">
                  <h3 style={{ fontSize: '1.22rem', marginBottom: '6px' }}>{ex.title}</h3>
                  <p style={{ fontWeight: 700, color: '#39216F', marginBottom: '12px' }}>{ex.problem}</p>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      sound.click();
                      setRevealedExamples((prev) => ({ ...prev, [i]: !prev[i] }));
                    }}
                  >
                    {shown ? 'Hide Steps' : 'Reveal Step-by-Step Solution'}
                  </button>
                  {shown && (
                    <div style={{ marginTop: '14px' }}>
                      <ol style={{ margin: '0 0 12px 20px', color: '#29243D', fontWeight: 600 }}>
                        {ex.steps.map((st, idx) => (
                          <li key={idx} style={{ marginBottom: '6px' }}>{st}</li>
                        ))}
                      </ol>
                      <div className="math-formula-box" style={{ fontSize: '1.05rem', padding: '12px 18px' }}>
                        Answer: {ex.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <button className="btn btn-secondary" onClick={() => goStep('visual')}>
                <ArrowLeft size={16} /> Visual Demo
              </button>
              <button className="btn btn-primary btn-lg" onClick={() => goStep('check')}>
                Take Quick Check <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 'check' && currentQ && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <span className="section-badge" style={{ marginBottom: 0 }}>
                ✅ Step 5: Quick Check ({checkIdx + 1} / {world.quickCheck.length})
              </span>
              <span className="math-pill">
                {gameUnlocked ? '🎮 Game Time Unlocked!' : 'Pass all quick checks to unlock Game Time'}
              </span>
            </div>

            <h2 style={{ fontSize: '1.45rem' }}>{currentQ.question}</h2>

            <div className="option-grid">
              {currentQ.options.map((opt, optIdx) => {
                let cls = 'option-btn';
                if (currentQSolved && optIdx === currentQ.correct) cls += ' correct';
                else if (checkPicked === optIdx && optIdx !== currentQ.correct && !currentQSolved) cls += ' wrong';
                return (
                  <button
                    key={opt}
                    className={cls}
                    disabled={currentQSolved}
                    onClick={() => handleCheckOption(currentQ, optIdx)}
                  >
                    {currentQSolved && optIdx === currentQ.correct && <CheckCircle2 size={18} />}
                    {checkPicked === optIdx && optIdx !== currentQ.correct && !currentQSolved && <AlertCircle size={18} />}
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {checkPicked !== null && !currentQSolved && (
              <div className="feedback-banner error" role="alert">
                <AlertCircle size={20} />
                <span>Almost! Give it another try—or tap Hint below for help from SETTI.</span>
              </div>
            )}

            {currentQSolved && (
              <div className="feedback-banner success" role="status">
                <CheckCircle2 size={20} />
                <span>Correct! {currentQ.explanation}</span>
              </div>
            )}

            {checkHint && !currentQSolved && (
              <div className="feedback-banner hint">
                <Lightbulb size={20} />
                <span>SETTI&apos;s Hint: {currentQ.hint}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setCheckHint((h) => !h)} disabled={currentQSolved}>
                <Lightbulb size={15} /> {checkHint ? 'Hide Hint' : 'Show Hint'}
              </button>

              {currentQSolved && checkIdx + 1 < world.quickCheck.length && (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    sound.click();
                    setCheckIdx((i) => i + 1);
                    setCheckPicked(null);
                    setCheckHint(false);
                  }}
                >
                  Next Question <ArrowRight size={16} />
                </button>
              )}

              {gameUnlocked && (
                <button className="btn btn-gold glow" onClick={() => goStep('game')}>
                  Enter Game Time: {world.gameTitle}! <ArrowRight size={17} />
                </button>
              )}
            </div>

            {!gameUnlocked && (
              <SettiMascot
                compact
                mood="thinking"
                message="Finish this quick check to prove you're ready—then I'll unlock the mini-game!"
              />
            )}
          </div>
        )}

        {step === 'game' && (gameUnlocked ? renderGame() : (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <Lock size={44} color="#7545D9" />
            <h2 style={{ marginTop: '12px' }}>Game Time is Waiting!</h2>
            <p style={{ color: '#5C5477', marginTop: '6px', marginBottom: '18px' }}>
              Complete the Quick Check first so you know all the magic rules before playing!
            </p>
            <button className="btn btn-primary" onClick={() => goStep('check')}>
              Go to Quick Check <ArrowRight size={16} />
            </button>
          </div>
        ))}

        {step === 'reward' && (
          <div style={{ textAlign: 'center', padding: '24px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <div style={{ fontSize: '4.5rem' }} aria-hidden="true">{world.rewardIcon}</div>
            <span className="section-badge" style={{ background: '#FFF7D6', color: '#8A5D00' }}>
              🏆 World {world.id} Conquered!
            </span>
            <h2 style={{ fontSize: '2rem' }}>{world.rewardName} Collected!</h2>
            <p style={{ color: '#5C5477', maxWidth: '520px', fontWeight: 700 }}>
              You mastered <strong>{world.name}</strong> and earned{' '}
              <strong>{wp.starsEarned || 0}/3 stars</strong>!
              {world.id < 7
                ? ` World ${world.id + 1} is now unlocked on your Adventure Map!`
                : ' You conquered the entire SET UNIVERSE!'}
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '6px' }}>
              {world.id === 7 ? (
                <button className="btn btn-gold btn-lg glow" onClick={() => setShowCert(true)}>
                  <Award size={19} /> Open Master Certificate
                </button>
              ) : (
                <button className="btn btn-gold btn-lg glow" onClick={() => onOpenWorld(world.id + 1)}>
                  Proceed to World {world.id + 1} <ArrowRight size={18} />
                </button>
              )}
              <button className="btn btn-secondary" onClick={() => goStep('game')}>
                Replay Mini-Game
              </button>
              <button className="btn btn-secondary" onClick={onBackMap}>
                Adventure Map
              </button>
            </div>
          </div>
        )}
      </div>

      {rewardState && (
        <RewardModal
          world={world}
          scorePercent={rewardState.scorePercent}
          starsEarned={rewardState.starsEarned}
          onClose={() => setRewardState(null)}
          onNextWorld={() => {
            setRewardState(null);
            onOpenWorld(world.id + 1);
          }}
          onOpenCertificate={() => {
            setRewardState(null);
            setShowCert(true);
          }}
        />
      )}

      {showCert && <CertificateModal onClose={() => setShowCert(false)} />}
    </div>
  );
}

