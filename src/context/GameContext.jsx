import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { BADGES } from '../data/rewards.js';
import { sound } from '../utils/sound.js';

const STORAGE_KEY = 'set_universe_progress_v1';

const defaultProgress = () => ({
  explorerName: 'Explorer',
  points: 0,
  coins: 0,
  stars: 0,
  unlockedWorlds: [1],
  completedWorlds: [],
  completedZones: [], // for World 5: 'union', 'intersection', 'difference', 'complement'
  worldProgress: {
    1: { completedSteps: [], bestScore: 0, starsEarned: 0 },
    2: { completedSteps: [], bestScore: 0, starsEarned: 0 },
    3: { completedSteps: [], bestScore: 0, starsEarned: 0 },
    4: { completedSteps: [], bestScore: 0, starsEarned: 0 },
    5: { completedSteps: [], bestScore: 0, starsEarned: 0 },
    6: { completedSteps: [], bestScore: 0, starsEarned: 0 },
    7: { completedSteps: [], bestScore: 0, starsEarned: 0 },
  },
  earnedTreasures: [],
  earnedBadges: [],
  equippedAccessory: 'none',
  lastWorldId: 1,
  muted: false,
  musicOn: false,
  certificateDate: null,
  visitedHome: false,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    const base = defaultProgress();
    return {
      ...base,
      ...parsed,
      worldProgress: {
        ...base.worldProgress,
        ...(parsed.worldProgress || {}),
      },
    };
  } catch {
    return defaultProgress();
  }
}

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    sound.setMuted(state.muted);
  }, [state.muted]);

  const showToast = useCallback((message, icon = '✨') => {
    setToast({ message, icon, id: Date.now() });
    window.setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2600 ? null : prev));
    }, 2900);
  }, []);

  const triggerConfetti = useCallback(() => {
    setConfettiTrigger((c) => c + 1);
  }, []);

  const evaluateBadges = (draft) => {
    const newlyEarned = [];
    for (const badge of BADGES) {
      if (!draft.earnedBadges.includes(badge.id) && badge.check(draft)) {
        newlyEarned.push(badge.id);
      }
    }
    if (newlyEarned.length > 0) {
      draft.earnedBadges = [...draft.earnedBadges, ...newlyEarned];
    }
    return draft;
  };

  const awardPoints = useCallback((pts, coinBonus = 0, label = '') => {
    setState((prev) => {
      const next = {
        ...prev,
        points: prev.points + pts,
        coins: prev.coins + coinBonus,
      };
      return evaluateBadges(next);
    });
    if (label) {
      showToast(label, '🪙');
    }
  }, [showToast]);

  const completeStep = useCallback((worldId, stepId) => {
    setState((prev) => {
      const wp = prev.worldProgress[worldId] || { completedSteps: [], bestScore: 0, starsEarned: 0 };
      const alreadyDone = wp.completedSteps.includes(stepId);
      const completedSteps = alreadyDone ? wp.completedSteps : [...wp.completedSteps, stepId];
      const next = {
        ...prev,
        lastWorldId: worldId,
        points: alreadyDone ? prev.points : prev.points + (stepId === 'concept' ? 20 : 10),
        coins: alreadyDone ? prev.coins : prev.coins + (stepId === 'concept' ? 15 : 5),
        worldProgress: {
          ...prev.worldProgress,
          [worldId]: {
            ...wp,
            completedSteps,
          },
        },
      };
      return evaluateBadges(next);
    });
  }, []);

  const completeZone = useCallback((zoneId) => {
    setState((prev) => {
      if (prev.completedZones.includes(zoneId)) return prev;
      const next = {
        ...prev,
        completedZones: [...prev.completedZones, zoneId],
        points: prev.points + 25,
        coins: prev.coins + 20,
      };
      return evaluateBadges(next);
    });
  }, []);

  const completeWorld = useCallback((worldId, scorePercent = 100, rewardId = '') => {
    const starsForScore = scorePercent >= 90 ? 3 : scorePercent >= 70 ? 2 : 1;
    setState((prev) => {
      const wp = prev.worldProgress[worldId] || { completedSteps: [], bestScore: 0, starsEarned: 0 };
      const newStarsEarned = Math.max(wp.starsEarned || 0, starsForScore);
      const starDiff = Math.max(0, newStarsEarned - (wp.starsEarned || 0));
      const firstCompletion = !prev.completedWorlds.includes(worldId);

      const nextWorldId = worldId < 7 ? worldId + 1 : null;
      const unlockedWorlds =
        nextWorldId && !prev.unlockedWorlds.includes(nextWorldId)
          ? [...prev.unlockedWorlds, nextWorldId]
          : prev.unlockedWorlds;

      const completedWorlds = firstCompletion
        ? [...prev.completedWorlds, worldId]
        : prev.completedWorlds;

      const earnedTreasures =
        rewardId && !prev.earnedTreasures.includes(rewardId)
          ? [...prev.earnedTreasures, rewardId]
          : prev.earnedTreasures;

      const allSteps = ['story', 'concept', 'visual', 'examples', 'check', 'game', 'reward'];
      const mergedSteps = Array.from(new Set([...wp.completedSteps, ...allSteps]));

      const bonusPts = firstCompletion ? 60 + (starsForScore === 3 ? 25 : 0) : 15;
      const bonusCoins = firstCompletion ? 50 + starsForScore * 10 : 15;

      const next = {
        ...prev,
        points: prev.points + bonusPts,
        coins: prev.coins + bonusCoins,
        stars: prev.stars + starDiff,
        unlockedWorlds,
        completedWorlds,
        earnedTreasures,
        lastWorldId: nextWorldId || worldId,
        certificateDate: worldId === 7 && !prev.certificateDate ? new Date().toLocaleDateString() : prev.certificateDate,
        worldProgress: {
          ...prev.worldProgress,
          [worldId]: {
            completedSteps: mergedSteps,
            bestScore: Math.max(wp.bestScore || 0, Math.round(scorePercent)),
            starsEarned: newStarsEarned,
          },
        },
      };
      return evaluateBadges(next);
    });
    sound.treasure();
    triggerConfetti();
  }, [triggerConfetti]);

  const setExplorerName = useCallback((name) => {
    const clean = name.trim() || 'Explorer';
    setState((prev) => ({ ...prev, explorerName: clean }));
  }, []);

  const equipAccessory = useCallback((accId) => {
    setState((prev) => ({ ...prev, equippedAccessory: accId }));
    sound.click();
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => {
      const muted = !prev.muted;
      sound.setMuted(muted);
      return { ...prev, muted, musicOn: muted ? false : prev.musicOn };
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setState((prev) => {
      const musicOn = !prev.musicOn;
      if (musicOn && !prev.muted) {
        sound.startMusic();
      } else {
        sound.stopMusic();
      }
      return { ...prev, musicOn: prev.muted ? false : musicOn };
    });
  }, []);

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultProgress());
    showToast('Progress reset. Ready for a fresh adventure!', '🌱');
  }, [showToast]);

  const isWorldUnlocked = useCallback(
    (worldId) => state.unlockedWorlds.includes(worldId),
    [state.unlockedWorlds]
  );

  const isWorldCompleted = useCallback(
    (worldId) => state.completedWorlds.includes(worldId),
    [state.completedWorlds]
  );

  const overallPercent = Math.round((state.completedWorlds.length / 7) * 100);

  return (
    <GameContext.Provider
      value={{
        state,
        overallPercent,
        confettiTrigger,
        toast,
        triggerConfetti,
        showToast,
        awardPoints,
        completeStep,
        completeZone,
        completeWorld,
        setExplorerName,
        equipAccessory,
        toggleMute,
        toggleMusic,
        resetProgress,
        isWorldUnlocked,
        isWorldCompleted,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}

