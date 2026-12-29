import React from 'react';
import { useGame } from '../context/GameContext.jsx';
import { ACCESSORIES } from '../data/rewards.js';

const MOOD_ICONS = {
  happy: '😊',
  excited: '🤩',
  thinking: '🤔',
  celebrate: '🎉',
  encourage: '💪',
  detective: '🔍',
  magic: '✨',
};

export default function SettiMascot({
  message = "Hey Explorer! Ready for a new adventure?",
  mood = 'happy',
  compact = false,
  action = null,
}) {
  const { state } = useGame();
  const equipped = ACCESSORIES.find((a) => a.id === state.equippedAccessory);

  return (
    <div className={`setti-box ${compact ? 'compact' : ''}`} role="status" aria-live="polite">
      <div className="setti-avatar-wrap">
        {equipped && equipped.id !== 'none' && (
          <span className="setti-acc-badge" title={`Equipped: ${equipped.name}`}>
            {equipped.icon}
          </span>
        )}
        <img
          src="/images/setti-mascot.jpg"
          alt="SETTI, your magical purple and turquoise guide"
        />
        <span className="setti-mood-badge" aria-hidden="true">
          {MOOD_ICONS[mood] || '✨'}
        </span>
      </div>
      <div className="setti-bubble">
        <div className="setti-name">SETTI • Your Guide</div>
        <p className="setti-text">{message}</p>
        {action && <div style={{ marginTop: '10px' }}>{action}</div>}
      </div>
    </div>
  );
}

