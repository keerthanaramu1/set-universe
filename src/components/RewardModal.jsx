import React from 'react';
import { motion } from 'framer-motion';
import { Star, Coins, Sparkles, ArrowRight, Award } from 'lucide-react';
import SettiMascot from './SettiMascot.jsx';

export default function RewardModal({
  world,
  scorePercent,
  starsEarned,
  onClose,
  onNextWorld,
  onOpenCertificate,
}) {
  const isFinal = world.id === 7;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="reward-modal-title">
      <motion.div
        className="modal-card"
        initial={{ scale: 0.78, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
      >
        <div style={{ fontSize: '4.2rem', marginBottom: '6px' }} aria-hidden="true">
          {world.rewardIcon}
        </div>
        <span className="section-badge" style={{ background: '#FFF7D6', color: '#8A5D00' }}>
          <Sparkles size={14} /> Treasure Unlocked!
        </span>
        <h2 id="reward-modal-title" style={{ fontSize: '1.9rem', marginTop: '6px' }}>
          {world.rewardName}
        </h2>
        <p style={{ color: '#5C5477', marginTop: '6px', fontWeight: 700 }}>
          You conquered {world.name} with {Math.round(scorePercent)}% mastery!
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            margin: '18px 0 12px',
          }}
          aria-label={`Earned ${starsEarned} out of 3 stars`}
        >
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              size={38}
              fill={n <= starsEarned ? '#FFD65A' : '#EDE6FF'}
              color={n <= starsEarned ? '#B47A00' : '#C4B5FD'}
            />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '18px', flexWrap: 'wrap' }}>
          <span className="stat-pill stars">
            <Star size={16} fill="#F5B727" color="#B47A00" /> +{starsEarned} Stars
          </span>
          <span className="stat-pill coins">
            <Coins size={16} color="#C25E00" /> +{50 + starsEarned * 10} Coins
          </span>
        </div>

        <SettiMascot
          compact
          mood="celebrate"
          message={
            isFinal
              ? 'HOORAY! You are now a true SET UNIVERSE MASTER! Claim your official certificate!'
              : `Great job! You found the ${world.rewardName} and unlocked World ${world.id + 1}!`
          }
        />

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' }}>
          {isFinal ? (
            <button className="btn btn-gold glow" onClick={onOpenCertificate}>
              <Award size={18} /> View Master Certificate
            </button>
          ) : (
            <button className="btn btn-gold glow" onClick={onNextWorld}>
              Go to World {world.id + 1} <ArrowRight size={17} />
            </button>
          )}
          <button className="btn btn-secondary" onClick={onClose}>
            Stay in World {world.id}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

