import React, { useState } from 'react';
import {
  Home,
  Map,
  BookOpen,
  Gamepad2,
  BarChart3,
  Gem,
  Trophy,
  HelpCircle,
  Star,
  Coins,
  Volume2,
  VolumeX,
  Music,
  Menu,
  X,
} from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';
import { sound } from '../utils/sound.js';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Adventure Map', icon: Map },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'play', label: 'Play Zone', icon: Gamepad2 },
  { id: 'progress', label: 'My Progress', icon: BarChart3 },
  { id: 'chest', label: 'Treasure Chest', icon: Gem },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'help', label: 'Help', icon: HelpCircle },
];

export default function Navbar({ currentPage, onNavigate }) {
  const { state, toggleMute, toggleMusic } = useGame();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleGo = (page) => {
    sound.click();
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="brand-btn" onClick={() => handleGo('home')} aria-label="SET UNIVERSE Home">
          <span className="brand-logo" aria-hidden="true">∪</span>
          <span className="brand-text">
            <span className="brand-title">SET UNIVERSE</span>
            <span className="brand-sub">Magical World of Sets</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              currentPage === item.id ||
              (currentPage.startsWith('world-') && item.id === 'map');
            return (
              <button
                key={item.id}
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => handleGo(item.id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-stats">
          <span className="stat-pill stars" title="Stars earned">
            <Star size={15} fill="#F5B727" color="#B47A00" aria-hidden="true" />
            {state.stars}
          </span>
          <span className="stat-pill coins" title="Magical coins earned">
            <Coins size={15} color="#C25E00" aria-hidden="true" />
            {state.coins}
          </span>
          <button
            className="icon-btn"
            onClick={toggleMusic}
            title={state.musicOn ? 'Pause adventure music' : 'Play gentle adventure music'}
            aria-label={state.musicOn ? 'Pause adventure music' : 'Play gentle adventure music'}
            style={{
              background: state.musicOn ? '#EDE6FF' : '#FFFFFF',
              borderColor: state.musicOn ? '#7545D9' : undefined,
            }}
          >
            <Music size={17} />
          </button>
          <button
            className="icon-btn"
            onClick={toggleMute}
            title={state.muted ? 'Unmute sound effects' : 'Mute sound effects'}
            aria-label={state.muted ? 'Unmute sound effects' : 'Mute sound effects'}
          >
            {state.muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <button
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => handleGo(item.id)}
              style={{ justifyContent: 'flex-start' }}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}

