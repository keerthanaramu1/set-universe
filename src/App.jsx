import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import FloatingParticles from './components/FloatingParticles.jsx';
import ConfettiOverlay from './components/ConfettiOverlay.jsx';
import { useGame } from './context/GameContext.jsx';

import HomePage from './pages/HomePage.jsx';
import AdventureMapPage from './pages/AdventureMapPage.jsx';
import LearnHubPage from './pages/LearnHubPage.jsx';
import PlayZonePage from './pages/PlayZonePage.jsx';
import WorldExperiencePage from './pages/WorldExperiencePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import TreasureChestPage from './pages/TreasureChestPage.jsx';
import AchievementsPage from './pages/AchievementsPage.jsx';
import HelpPage from './pages/HelpPage.jsx';

export default function App() {
  const [page, setPage] = useState('home');
  const [activeWorldId, setActiveWorldId] = useState(1);
  const [worldInitialStep, setWorldInitialStep] = useState('story');
  const { toast } = useGame();

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWorld = (worldId, initialStep = 'story') => {
    setActiveWorldId(worldId);
    setWorldInitialStep(initialStep);
    setPage(`world-${worldId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHome = page === 'home';

  const renderPage = () => {
    if (page.startsWith('world-')) {
      return (
        <WorldExperiencePage
          worldId={activeWorldId}
          initialStep={worldInitialStep}
          onBackMap={() => navigate('map')}
          onOpenWorld={(id, step = 'story') => openWorld(id, step)}
        />
      );
    }
    switch (page) {
      case 'home':
        return <HomePage onNavigate={navigate} onOpenWorld={openWorld} />;
      case 'map':
        return <AdventureMapPage onOpenWorld={openWorld} />;
      case 'learn':
        return <LearnHubPage onOpenWorld={openWorld} />;
      case 'play':
        return <PlayZonePage onOpenWorld={openWorld} />;
      case 'progress':
        return <DashboardPage onOpenWorld={openWorld} onNavigate={navigate} />;
      case 'chest':
        return <TreasureChestPage />;
      case 'achievements':
        return <AchievementsPage />;
      case 'help':
        return <HelpPage />;
      default:
        return <HomePage onNavigate={navigate} onOpenWorld={openWorld} />;
    }
  };

  return (
    <div className="app-shell">
      <FloatingParticles />
      <ConfettiOverlay />
      <Navbar currentPage={page} onNavigate={navigate} />

      <main className={`main-content ${isHome ? 'full-bleed' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: '22px',
            right: '22px',
            zIndex: 130,
            background: '#39216F',
            color: '#FFFFFF',
            padding: '12px 18px',
            borderRadius: '18px',
            boxShadow: '0 14px 32px rgba(57, 33, 111, 0.35)',
            border: '2px solid #FFD65A',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>{toast.icon}</span>
          <span>{toast.message}</span>
        </div>
      )}

      <footer className="footer">
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#FFD65A', marginBottom: '4px' }}>
          ✨ SET UNIVERSE – The Magical World of Sets ✨
        </div>
        <div>
          Explore. Learn. Play. Unlock. • Progress saves automatically in your browser.
        </div>
      </footer>
    </div>
  );
}

