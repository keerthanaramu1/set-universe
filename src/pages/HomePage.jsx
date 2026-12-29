import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Play,
  HelpCircle,
  Star,
  Coins,
  Globe,
  Trophy,
  ArrowRight,
  Compass,
  BookOpen,
  Gamepad2,
  Gem,
} from 'lucide-react';
import { WORLDS } from '../data/worlds.js';
import { TREASURES, getLevelInfo } from '../data/rewards.js';
import { useGame } from '../context/GameContext.jsx';
import WorldCard from '../components/WorldCard.jsx';
import SettiMascot from '../components/SettiMascot.jsx';
import { sound } from '../utils/sound.js';

export default function HomePage({ onNavigate, onOpenWorld }) {
  const { state, overallPercent } = useGame();
  const levelInfo = getLevelInfo(state.points);
  const isReturning = state.points > 0 || state.completedWorlds.length > 0;
  const nextWorld = WORLDS.find((w) => w.id === state.lastWorldId) || WORLDS[0];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-banner" aria-label="Welcome to Set Universe">
        <img
          src="/images/hero-universe.jpg"
          alt="Magical floating islands with a glowing crystal castle and portal in SET UNIVERSE"
          className="hero-bg-img"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="hero-eyebrow">
              <Sparkles size={15} /> Magical Math Adventure • 7 Worlds
            </span>
            <h1 className="hero-title">SET UNIVERSE</h1>
            <p className="hero-tagline">Explore. Learn. Play. Unlock.</p>
            <p className="hero-desc">
              &ldquo;Welcome, Explorer! Enter the magical world of mathematics and discover the
              secrets of Sets.&rdquo;
            </p>
            <div className="hero-actions">
              <button
                className="btn btn-gold btn-lg glow"
                onClick={() => {
                  sound.unlock();
                  onNavigate('map');
                }}
              >
                <Compass size={21} /> ENTER THE UNIVERSE
              </button>
              <button
                className="btn btn-glass btn-lg"
                onClick={() => {
                  sound.click();
                  onNavigate('help');
                }}
              >
                <HelpCircle size={20} /> HOW TO PLAY
              </button>
            </div>
            <div className="hero-mini-stats">
              <span className="hero-stat-chip">🎯 Beginner Friendly</span>
              <span className="hero-stat-chip">🔮 Live Venn Diagrams</span>
              <span className="hero-stat-chip">🏆 Collect 7 Treasures</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-mascot-stage"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <div className="portal-ring">
              <img
                src="/images/setti-mascot.jpg"
                alt="SETTI, the friendly purple and turquoise wizard creature"
                className="hero-mascot-img"
              />
            </div>
            <div className="hero-speech">
              {isReturning
                ? `Welcome back, ${state.explorerName}! Ready for ${nextWorld.name}?`
                : "Hey Explorer! Ready for a magical Set Theory adventure?"}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container-inner">
        {/* PROGRESS PREVIEW STRIP */}
        <section className="progress-strip" aria-label="Your adventure progress summary">
          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: '#EBFDF5', color: '#1F8A4E' }}>
              <Globe size={25} />
            </div>
            <div>
              <div className="kpi-value">{state.completedWorlds.length} / 7</div>
              <div className="kpi-label">Worlds Completed</div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: '#FFF7D6', color: '#B47A00' }}>
              <Star size={25} fill="#FFD65A" />
            </div>
            <div>
              <div className="kpi-value">{state.stars}</div>
              <div className="kpi-label">Stars Earned</div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: '#FFF0E0', color: '#C25E00' }}>
              <Gem size={25} />
            </div>
            <div>
              <div className="kpi-value">{state.earnedTreasures.length} / 7</div>
              <div className="kpi-label">Treasures Collected</div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon" style={{ background: '#EDE6FF', color: '#7545D9' }}>
              <Trophy size={25} />
            </div>
            <div>
              <div className="kpi-value">Lv. {levelInfo.current.level}</div>
              <div className="kpi-label">{levelInfo.current.title}</div>
            </div>
          </div>
        </section>

        {/* SECTION 1 & 2: WELCOME + MEET SETTI */}
        <section className="home-section">
          <div className="section-header">
            <span className="section-badge">✨ Welcome to Set Universe</span>
            <h2>Math Feels Like a Magical Quest</h2>
            <p>
              No boring textbooks here! Every concept is explained in simple English with everyday
              examples, glowing visuals, interactive puzzles, and real rewards.
            </p>
          </div>

          <div className="grid-2">
            <div className="card card-soft" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h3 style={{ fontSize: '1.45rem' }}>
                {isReturning ? 'Pick Up Your Adventure!' : 'First Time Here? Start Easily!'}
              </h3>
              <p style={{ color: '#5C5477' }}>
                SET UNIVERSE follows one golden learning path:
              </p>
              <div
                style={{
                  background: '#F2EDFF',
                  padding: '14px 16px',
                  borderRadius: '16px',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  color: '#39216F',
                  textAlign: 'center',
                  fontSize: '0.96rem',
                }}
              >
                LEARN → VISUALIZE → PRACTICE → PLAY → EARN → UNLOCK
              </div>
              <p style={{ color: '#5C5477' }}>
                Every world teaches the concept first—using fruits, stars, magic boxes, and Venn
                diagrams—before unlocking its interactive mini-game and hidden treasure!
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => onOpenWorld(nextWorld.id)}
                >
                  <Play size={16} />{' '}
                  {isReturning ? `Continue World ${nextWorld.id}` : 'Start World 1: Garden'}
                </button>
                <button className="btn btn-secondary" onClick={() => onNavigate('learn')}>
                  <BookOpen size={16} /> Try Venn Sandbox
                </button>
              </div>
            </div>

            <div className="card card-soft" style={{ display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.45rem' }}>Meet Your Guide – SETTI</h3>
              <SettiMascot
                mood="magic"
                message="Hi! I'm SETTI! I explain tricky ideas with simple words, cheer when you solve a puzzle, and drop helpful hints whenever you get stuck!"
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <span className="math-pill">💡 Simple Explanations</span>
                <span className="math-pill">🆘 Friendly Hints</span>
                <span className="math-pill">🎉 Celebrations</span>
                <span className="math-pill">👑 Unlockable Accessories</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: EXPLORE THE 7 MAGICAL WORLDS */}
        <section className="home-section">
          <div className="section-header">
            <span className="section-badge">🗺️ 7 Connected Worlds</span>
            <h2>Explore the Seven Magical Worlds</h2>
            <p>
              Begin at the Beginner&apos;s Garden and journey across floating islands all the way to
              the Ultimate Treasure Castle!
            </p>
          </div>
          <div className="worlds-grid">
            {WORLDS.map((world) => (
              <WorldCard key={world.id} world={world} onOpenWorld={onOpenWorld} />
            ))}
          </div>
        </section>

        {/* SECTION 4: HOW THE ADVENTURE WORKS */}
        <section className="home-section">
          <div className="section-header">
            <span className="section-badge">🧭 Step-by-Step Journey</span>
            <h2>How the Adventure Works</h2>
          </div>
          <div className="grid-4">
            {[
              { icon: '📖', title: '1. Read & Story', desc: 'Short magical story + simple English concept cards.' },
              { icon: '🔮', title: '2. Visualize', desc: 'Tap boxes, symbols, and live glowing Venn diagrams.' },
              { icon: '🎮', title: '3. Play the Game', desc: 'Sort, match, unlock doors, and solve mysteries.' },
              { icon: '🏆', title: '4. Earn & Unlock', desc: 'Collect stars, coins, treasures, and the next island!' },
            ].map((step) => (
              <div key={step.title} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.4rem', marginBottom: '8px' }} aria-hidden="true">{step.icon}</div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>{step.title}</h3>
                <p style={{ color: '#5C5477', fontSize: '0.94rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: REWARDS & ACHIEVEMENTS PREVIEW */}
        <section className="home-section">
          <div className="section-header">
            <span className="section-badge">🧰 Treasure Collection</span>
            <h2>Your Rewards & Treasures</h2>
            <p>Every world hides a unique magical artifact waiting inside your Treasure Chest.</p>
          </div>
          <div className="card">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
              {TREASURES.map((t) => {
                const earned = state.earnedTreasures.includes(t.id);
                return (
                  <div
                    key={t.id}
                    style={{
                      flex: '1 1 130px',
                      maxWidth: '155px',
                      padding: '14px 10px',
                      borderRadius: '18px',
                      textAlign: 'center',
                      background: earned ? '#FFF9E5' : '#F4F1FA',
                      border: `2px solid ${earned ? '#FFD65A' : '#DDD6FE'}`,
                      opacity: earned ? 1 : 0.72,
                    }}
                  >
                    <div style={{ fontSize: '2rem', filter: earned ? 'none' : 'grayscale(1)' }} aria-hidden="true">
                      {t.icon}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.84rem', marginTop: '6px', color: '#39216F' }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: earned ? '#1F8A4E' : '#7C7494' }}>
                      {earned ? '✅ Collected' : '🔒 Locked'}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button className="btn btn-secondary" onClick={() => onNavigate('chest')}>
                <Gem size={16} /> Open My Treasure Chest
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 6: CONTINUE LEARNING CTA */}
        <section className="home-section">
          <div
            className="card"
            style={{
              background: 'linear-gradient(135deg, #39216F 0%, #7545D9 62%, #42D6C1 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              flexWrap: 'wrap',
              padding: '32px',
              border: 'none',
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', marginBottom: '8px' }}>
                Ready to Continue Your Journey?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.92)', marginBottom: '14px' }}>
                Overall adventure progress: <strong>{overallPercent}%</strong> complete •{' '}
                <strong>{state.points}</strong> magic points •{' '}
                <strong>{state.coins}</strong> coins collected.
              </p>
              <div className="progress-track" style={{ background: 'rgba(255,255,255,0.22)', maxWidth: '420px' }}>
                <div className="progress-fill" style={{ width: `${overallPercent}%`, background: '#FFD65A' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button className="btn btn-gold btn-lg" onClick={() => onNavigate('map')}>
                Open Adventure Map <ArrowRight size={18} />
              </button>
              <button className="btn btn-glass btn-lg" onClick={() => onNavigate('play')}>
                <Gamepad2 size={18} /> Play Zone
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

