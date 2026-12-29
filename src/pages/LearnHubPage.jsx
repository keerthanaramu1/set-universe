import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { WORLDS } from '../data/worlds.js';
import WorldCard from '../components/WorldCard.jsx';
import { VennDiagram } from '../components/VennDiagram.jsx';
import { setUnion, setIntersection, setDifference, setComplement, formatSet } from '../utils/setMath.js';
import { sound } from '../utils/sound.js';

const PRESETS = [
  {
    name: 'Numbers',
    U: ['1', '2', '3', '4', '5', '6', '7', '8'],
    A: ['1', '2', '3', '4'],
    B: ['3', '4', '5', '6'],
    labelA: 'A',
    labelB: 'B',
  },
  {
    name: 'Fruits',
    U: ['🍎', '🍌', '🍇', '🍊', '🍓', '🥝'],
    A: ['🍎', '🍌', '🍇'],
    B: ['🍇', '🍊', '🍓'],
    labelA: 'Sweet',
    labelB: 'Juice',
  },
  {
    name: 'Disjoint',
    U: ['1', '2', '3', '4', '5', '6', '7'],
    A: ['1', '3', '5'],
    B: ['2', '4', '6'],
    labelA: 'Odd',
    labelB: 'Even',
    disjoint: true,
  },
];

const OPS = [
  { id: 'union', label: 'A ∪ B (Union)', desc: 'All elements in A, or B, or both.' },
  { id: 'intersection', label: 'A ∩ B (Intersection)', desc: 'Only elements shared by BOTH A and B.' },
  { id: 'diffAB', label: 'A − B (Difference)', desc: 'Elements in A that are NOT in B.' },
  { id: 'diffBA', label: 'B − A (Difference)', desc: 'Elements in B that are NOT in A.' },
  { id: 'compA', label: "A′ (Complement)", desc: 'Everything in U outside circle A.' },
  { id: 'outside', label: '(A ∪ B)′ (Outside)', desc: 'Everything in U outside BOTH circles.' },
];

export default function LearnHubPage({ onOpenWorld }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [op, setOp] = useState('union');
  const preset = PRESETS[presetIdx];

  const onlyA = setDifference(preset.A, preset.B);
  const both = setIntersection(preset.A, preset.B);
  const onlyB = setDifference(preset.B, preset.A);
  const outside = setComplement(setUnion(preset.A, preset.B), preset.U);

  const computeResult = () => {
    switch (op) {
      case 'union': return setUnion(preset.A, preset.B);
      case 'intersection': return setIntersection(preset.A, preset.B);
      case 'diffAB': return setDifference(preset.A, preset.B);
      case 'diffBA': return setDifference(preset.B, preset.A);
      case 'compA': return setComplement(preset.A, preset.U);
      case 'outside': return outside;
      default: return [];
    }
  };

  const opMeta = OPS.find((o) => o.id === op);
  const result = computeResult();

  return (
    <div>
      <div className="section-header" style={{ textAlign: 'left', marginLeft: 0 }}>
        <span className="section-badge">
          <BookOpen size={14} /> Learn & Interactive Lab
        </span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}>Live Venn & Set Operations Lab</h1>
        <p style={{ marginTop: '6px' }}>
          Click any set operation below to watch the Venn diagram highlight the exact mathematical
          region in real time!
        </p>
      </div>

      {/* Live Venn Explorer */}
      <div className="card card-elevated" style={{ marginBottom: '34px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {PRESETS.map((p, i) => (
              <button
                key={p.name}
                className={`btn btn-sm ${presetIdx === i ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  sound.click();
                  setPresetIdx(i);
                }}
              >
                {p.name} Example
              </button>
            ))}
          </div>
          <span className="math-pill"><Sparkles size={14} /> U = {formatSet(preset.U)}</span>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div>
            <VennDiagram
              labelA={preset.labelA}
              labelB={preset.labelB}
              highlight={op}
              disjoint={Boolean(preset.disjoint)}
              placements={{ onlyA, both, onlyB, outside }}
              activeHighlightLabel={opMeta.label}
              height={310}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="math-pill">{preset.labelA} = {formatSet(preset.A)}</span>
              <span className="math-pill">{preset.labelB} = {formatSet(preset.B)}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '8px' }}>
              {OPS.map((o) => (
                <button
                  key={o.id}
                  className={`option-btn ${op === o.id ? 'selected' : ''}`}
                  style={{ padding: '10px 12px', fontSize: '0.88rem' }}
                  onClick={() => {
                    sound.click();
                    setOp(o.id);
                  }}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <div className="math-formula-box" style={{ textAlign: 'left', fontSize: '1.04rem' }}>
              <div style={{ opacity: 0.85, fontSize: '0.86rem', marginBottom: '4px' }}>{opMeta.desc}</div>
              <div>
                {opMeta.label.split(' ')[0]} {opMeta.label.split(' ')[1]} {opMeta.label.split(' ')[2]} ={' '}
                <span style={{ color: '#FFD65A' }}>{formatSet(result)}</span>
              </div>
              <div style={{ fontSize: '0.82rem', opacity: 0.85, marginTop: '4px' }}>
                Cardinality: n = {result.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All World Lessons */}
      <h2 style={{ fontSize: '1.6rem', marginBottom: '16px' }}>Structured World Lessons (Learn → Play)</h2>
      <div className="worlds-grid">
        {WORLDS.map((w) => (
          <WorldCard key={w.id} world={w} onOpenWorld={onOpenWorld} mode="learn" />
        ))}
      </div>
    </div>
  );
}

