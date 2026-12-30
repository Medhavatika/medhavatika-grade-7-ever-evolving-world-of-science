import { createContext, useContext, useEffect, useReducer, useState, useCallback } from 'react';
import { STAGES, BADGES } from '../data/chapterConfig.js';
import { loadSavedState, saveState, clearSavedState } from '../utils/storage.js';

export const INITIAL_STATE = {
  activeView: 'overview', // 'overview' | stage.id | 'notes' | 'progress'
  completedStages: [],
  xp: 0,
  badges: [],
  universeCompleted: [],
  spark: {
    curiosityViewed: [],
    flightRuns: [],
    bestDistance: 0,
    reflectionPicked: null,
  },
  web: {
    solvedPhenomena: [],
  },
  timeline: {
    exploredTracks: [],
    solvedSequences: [],
  },
  workbench: {
    completedLabs: [],
    labAttempts: {},
  },
  future: {
    completedChallenges: [],
    bestScores: {},
  },
  mastery: {
    quizAnswers: {},
    quizScore: null,
    quizSubmitted: false,
    journalEntry: {
      question: '',
      branches: [],
      variable: '',
      savedAt: null,
    },
  },
  audio: {
    muted: false,
    rate: 1.0,
  },
};

function addUnique(arr, value) {
  return arr.includes(value) ? arr : [...arr, value];
}

function awardStageCompletion(state, stageId) {
  const stage = STAGES.find((s) => s.id === stageId);
  if (!stage) return state;
  if (state.completedStages.includes(stageId)) return state;

  const badge = BADGES.find((b) => b.id === stage.badgeId);
  return {
    ...state,
    completedStages: addUnique(state.completedStages, stageId),
    badges: badge ? addUnique(state.badges, badge.id) : state.badges,
    xp: state.xp + stage.xpReward,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, activeView: action.view };

    case 'UNIVERSE_COMPLETE_NODE': {
      const universeCompleted = addUnique(state.universeCompleted || [], action.nodeId);
      const isNew = !(state.universeCompleted || []).includes(action.nodeId);
      return {
        ...state,
        universeCompleted,
        xp: state.xp + (isNew ? 25 : 0),
      };
    }

    case 'UNIVERSE_RESET':
      return { ...state, universeCompleted: [] };

    case 'SPARK_VIEW_CURIOSITY': {
      const curiosityViewed = addUnique(state.spark.curiosityViewed, action.id);
      const next = { ...state, spark: { ...state.spark, curiosityViewed } };
      if (curiosityViewed.length >= 3 && next.spark.flightRuns.length >= 2) {
        return awardStageCompletion(next, 'spark-of-flight');
      }
      return next;
    }

    case 'SPARK_RECORD_FLIGHT': {
      const flightRuns = [...state.spark.flightRuns, action.run].slice(-12);
      const bestDistance = Math.max(state.spark.bestDistance, action.run.distance);
      const next = {
        ...state,
        spark: { ...state.spark, flightRuns, bestDistance },
      };
      if (flightRuns.length >= 2 && next.spark.curiosityViewed.length >= 3) {
        return awardStageCompletion(next, 'spark-of-flight');
      }
      return next;
    }

    case 'SPARK_SET_REFLECTION': {
      const next = {
        ...state,
        spark: { ...state.spark, reflectionPicked: action.value },
      };
      if (next.spark.flightRuns.length >= 2) {
        return awardStageCompletion(next, 'spark-of-flight');
      }
      return next;
    }

    case 'WEB_SOLVE_PHENOMENON': {
      const solvedPhenomena = addUnique(state.web.solvedPhenomena, action.id);
      const next = { ...state, web: { ...state.web, solvedPhenomena } };
      if (solvedPhenomena.length >= 4) {
        return awardStageCompletion(next, 'web-of-science');
      }
      return next;
    }

    case 'TIMELINE_EXPLORE_TRACK': {
      const exploredTracks = addUnique(state.timeline.exploredTracks, action.trackId);
      const next = { ...state, timeline: { ...state.timeline, exploredTracks } };
      if (exploredTracks.length >= 2 && next.timeline.solvedSequences.length >= 2) {
        return awardStageCompletion(next, 'shifting-horizons');
      }
      return next;
    }

    case 'TIMELINE_SOLVE_SEQUENCE': {
      const solvedSequences = addUnique(state.timeline.solvedSequences, action.trackId);
      const next = { ...state, timeline: { ...state.timeline, solvedSequences } };
      if (solvedSequences.length >= 2) {
        return awardStageCompletion(next, 'shifting-horizons');
      }
      return next;
    }

    case 'WORKBENCH_COMPLETE_LAB': {
      const completedLabs = addUnique(state.workbench.completedLabs, action.labId);
      const bonusXp =
        completedLabs.length === 3 && !state.workbench.completedLabs.includes(action.labId)
          ? 40
          : 0;
      const next = {
        ...state,
        xp: state.xp + bonusXp,
        workbench: {
          ...state.workbench,
          completedLabs,
          labAttempts: {
            ...state.workbench.labAttempts,
            [action.labId]: (state.workbench.labAttempts[action.labId] || 0) + 1,
          },
        },
      };
      if (completedLabs.length >= 2) {
        return awardStageCompletion(next, 'inquiry-workbench');
      }
      return next;
    }

    case 'FUTURE_RECORD_CHALLENGE': {
      const prevBest = state.future.bestScores[action.challengeId] || 0;
      const bestScores = {
        ...state.future.bestScores,
        [action.challengeId]: Math.max(prevBest, action.score),
      };
      const completedChallenges =
        action.score >= 70
          ? addUnique(state.future.completedChallenges, action.challengeId)
          : state.future.completedChallenges;
      const next = {
        ...state,
        future: { ...state.future, bestScores, completedChallenges },
      };
      if (completedChallenges.length >= 2) {
        return awardStageCompletion(next, 'future-builders');
      }
      return next;
    }

    case 'MASTERY_SET_ANSWER':
      return {
        ...state,
        mastery: {
          ...state.mastery,
          quizAnswers: {
            ...state.mastery.quizAnswers,
            [action.questionId]: action.answer,
          },
        },
      };

    case 'MASTERY_SUBMIT_QUIZ': {
      const next = {
        ...state,
        mastery: {
          ...state.mastery,
          quizScore: action.score,
          quizSubmitted: true,
        },
      };
      if (action.score >= 70 && next.mastery.journalEntry?.question?.trim().length >= 8) {
        return awardStageCompletion(next, 'explorers-log');
      }
      return next;
    }

    case 'MASTERY_RESET_QUIZ':
      return {
        ...state,
        mastery: {
          ...state.mastery,
          quizAnswers: {},
          quizScore: null,
          quizSubmitted: false,
        },
      };

    case 'MASTERY_SAVE_JOURNAL': {
      const next = {
        ...state,
        mastery: {
          ...state.mastery,
          journalEntry: {
            ...action.entry,
            savedAt: new Date().toISOString(),
          },
        },
      };
      if (next.mastery.quizSubmitted && (next.mastery.quizScore || 0) >= 70) {
        return awardStageCompletion(next, 'explorers-log');
      }
      return next;
    }

    case 'COMPLETE_STAGE_MANUAL':
      return awardStageCompletion(state, action.stageId);

    case 'SET_AUDIO_PREFS':
      return {
        ...state,
        audio: { ...state.audio, ...action.prefs },
      };

    case 'RESET_ALL':
      return INITIAL_STATE;

    default:
      return state;
  }
}

const ChapterStateContext = createContext(null);

export function ChapterStateProvider({ children }) {
  const [state, rawDispatch] = useReducer(reducer, INITIAL_STATE, (init) => loadSavedState(init));
  const [toastBadge, setToastBadge] = useState(null);

  // Sync URL hash -> initial/back navigation
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash || hash === 'overview') return;
      if (hash === 'notes' || hash === 'progress') {
        rawDispatch({ type: 'SET_VIEW', view: hash });
        return;
      }
      if (hash.startsWith('stage/')) {
        const id = hash.replace('stage/', '');
        if (STAGES.some((s) => s.id === id)) {
          rawDispatch({ type: 'SET_VIEW', view: id });
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Wrap dispatch to update state cleanly WITHOUT forcing page scroll or history jumps
  const dispatch = useCallback(
    (action) => {
      if (action.type === 'RESET_ALL') {
        clearSavedState();
        if (typeof window !== 'undefined' && window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }
      rawDispatch(action);
    },
    []
  );

  // Watch badges length to announce new unlocks
  useEffect(() => {
    const seenKey = 'medhavatika_g7_ch1_announced_badges';
    let announced = [];
    try {
      announced = JSON.parse(sessionStorage.getItem(seenKey) || '[]');
    } catch {
      announced = [];
    }
    const freshId = state.badges.find((id) => !announced.includes(id));
    if (freshId) {
      const badge = BADGES.find((b) => b.id === freshId);
      if (badge) {
        setToastBadge(badge);
        try {
          sessionStorage.setItem(seenKey, JSON.stringify([...announced, freshId]));
        } catch {
          // ignore
        }
      }
    }
  }, [state.badges]);

  const dismissToast = useCallback(() => setToastBadge(null), []);

  useEffect(() => {
    if (!toastBadge) return;
    const t = setTimeout(() => setToastBadge(null), 5200);
    return () => clearTimeout(t);
  }, [toastBadge]);

  const progressPercent = Math.round((state.completedStages.length / STAGES.length) * 100);

  return (
    <ChapterStateContext.Provider
      value={{
        state,
        dispatch,
        progressPercent,
        toastBadge,
        dismissToast,
      }}
    >
      {children}
    </ChapterStateContext.Provider>
  );
}

export function useChapterState() {
  const ctx = useContext(ChapterStateContext);
  if (!ctx) throw new Error('useChapterState must be used within ChapterStateProvider');
  return ctx;
}
