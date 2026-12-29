import React, { useState } from 'react';
import { Printer, X, Award, Star } from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';

export default function CertificateModal({ onClose }) {
  const { state, setExplorerName } = useGame();
  const [nameInput, setNameInput] = useState(state.explorerName);

  const handleSave = (e) => {
    e.preventDefault();
    setExplorerName(nameInput);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Certificate of Completion">
      <div className="modal-card" style={{ maxWidth: '720px' }}>
        <div className="certificate-print-area">
          <div className="certificate-frame">
            <div style={{ fontSize: '2.8rem', marginBottom: '6px' }} aria-hidden="true">👑🏆👑</div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.12em',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#7545D9',
                textTransform: 'uppercase',
              }}
            >
              SET UNIVERSE • Official Certificate
            </div>
            <h2 style={{ fontSize: '2.1rem', marginTop: '8px', color: '#39216F' }}>
              Set Universe Master
            </h2>
            <p style={{ marginTop: '14px', fontSize: '1.05rem', color: '#5C5477' }}>
              This magical scroll proudly certifies that
            </p>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 700,
                color: '#7545D9',
                margin: '10px auto',
                padding: '6px 24px',
                borderBottom: '3px dashed #D99B16',
                display: 'inline-block',
              }}
            >
              {state.explorerName}
            </div>
            <p style={{ marginTop: '10px', fontSize: '1.02rem', color: '#29243D', maxWidth: '500px', marginInline: 'auto' }}>
              has explored all <strong>7 Magical Worlds</strong> of Set Language & Set Theory, mastering
              sets, types, symbols, Venn diagrams, operations, and detective word problems!
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                marginTop: '20px',
                flexWrap: 'wrap',
                fontWeight: 800,
                color: '#39216F',
              }}
            >
              <span><Star size={16} fill="#FFD65A" color="#B47A00" /> {state.stars} Stars</span>
              <span>🌍 {state.completedWorlds.length}/7 Worlds</span>
              <span>🪙 {state.coins} Coins</span>
              <span>📅 {state.certificateDate || new Date().toLocaleDateString()}</span>
            </div>

            <div style={{ marginTop: '22px', fontSize: '0.88rem', color: '#7545D9', fontWeight: 700 }}>
              Signed with magic by SETTI • Guide of SET UNIVERSE
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '18px', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Enter your name"
            aria-label="Explorer name for certificate"
            style={{
              padding: '10px 14px',
              borderRadius: '14px',
              border: '2px solid #C4B5FD',
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '0.96rem',
            }}
          />
          <button type="submit" className="btn btn-secondary btn-sm">
            <Award size={15} /> Update Name
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
            <Printer size={15} /> Print Certificate
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={15} /> Close
          </button>
        </form>
      </div>
    </div>
  );
}

