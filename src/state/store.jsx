import { createContext, useContext, useEffect, useReducer } from "react";
import { makeAttempt, totalMastered, conceptMastered, unitMastered } from "../engine/adaptive.js";
import { pointsForResult, STICKERS, SHOP, MILESTONE_ITEMS, stageFor } from "../engine/rewards.js";
import { findConcept, findUnit } from "../content/index.js";

const KEY = "cqa-state-v1";

const initialState = {
  profile: null, // { name, companion, companionName }
  settings: {
    animations: true,
    ttsRate: 0.95,
    linearMode: false,
    milestoneBasis: "concept", // "concept" | "unit"
    parentPin: "",
    chunkMinutes: 7,
  },
  attempts: [],
  doneActivities: {},
  samples: [], // writing/dictation samples for parent review
  rewards: {
    points: 0,
    lifetimePoints: 0,
    stickers: [],
    owned: [],
    equipped: { hat: null, accessory: null, color: null, background: null },
    pendingUnlocks: [], // milestone items just earned, to celebrate
  },
  celebration: null, // transient: { type, item?, title }
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialState;
    const saved = JSON.parse(raw);
    return {
      ...initialState,
      ...saved,
      settings: { ...initialState.settings, ...(saved.settings || {}) },
      rewards: { ...initialState.rewards, ...(saved.rewards || {}) },
      celebration: null,
    };
  } catch {
    return initialState;
  }
}

function grantMilestoneItem(state) {
  const remaining = MILESTONE_ITEMS.filter((id) => !state.rewards.owned.includes(id));
  return remaining.length ? remaining[0] : null;
}

function reducer(state, action) {
  switch (action.type) {
    case "CREATE_PROFILE":
      return { ...state, profile: action.profile };

    case "UPDATE_SETTINGS":
      return { ...state, settings: { ...state.settings, ...action.patch } };

    case "RECORD_RESULT": {
      // action: { activity, concept, unit, result: {correct, partial}, seconds, sample? }
      const { activity, concept, unit, result, seconds, sample } = action;
      const attempt = makeAttempt({
        activityId: activity.id, conceptId: concept.id, unitId: unit.id,
        subject: unit.subject, type: activity.type, modality: activity.modality,
        correct: result.correct, partial: result.partial, seconds,
      });
      const attempts = [...state.attempts, attempt].slice(-3000);

      const pts = pointsForResult({ ...result, type: activity.type });
      let points = state.rewards.points + pts;
      const lifetimePoints = state.rewards.lifetimePoints + pts;
      let stickers = state.rewards.stickers;
      // a sticker every 50 lifetime points
      const before = Math.floor(state.rewards.lifetimePoints / 50);
      const after = Math.floor(lifetimePoints / 50);
      let celebration = null;
      if (after > before) {
        const sticker = STICKERS[stickers.length % STICKERS.length];
        stickers = [...stickers, sticker];
        celebration = { type: "sticker", title: `New sticker earned! ${sticker}` };
      }

      // milestone check: did this attempt complete a mastery?
      const wasMastered = conceptMastered(state.attempts, concept.id);
      const nowMastered = conceptMastered(attempts, concept.id);
      let owned = state.rewards.owned;
      if (!wasMastered && nowMastered) {
        const basis = state.settings.milestoneBasis;
        const unitDone = unitMastered(attempts, unit);
        const earned = basis === "concept" || unitDone;
        if (earned) {
          const item = grantMilestoneItem({ ...state, rewards: { ...state.rewards, owned } });
          if (item) {
            owned = [...owned, item];
            const meta = SHOP.find((s) => s.id === item);
            celebration = {
              type: "milestone",
              item: meta,
              title: basis === "unit" && unitDone
                ? `You mastered the whole ${unit.title} unit! BIG unlock: ${meta.label} ${meta.emoji}`
                : `You mastered ${concept.title}! BIG unlock: ${meta.label} ${meta.emoji}`,
            };
          } else {
            celebration = { type: "mastery", title: `You mastered ${concept.title}! 🏆` };
          }
        } else {
          celebration = { type: "mastery", title: `Concept mastered: ${concept.title} ⭐ Finish the unit for a BIG unlock!` };
        }
      }

      const samples = sample
        ? [...state.samples, { ...sample, conceptId: concept.id, conceptTitle: concept.title, subject: unit.subject, at: Date.now() }].slice(-200)
        : state.samples;

      return {
        ...state,
        attempts,
        doneActivities: { ...state.doneActivities, [activity.id]: true },
        samples,
        rewards: { ...state.rewards, points, lifetimePoints, stickers, owned },
        celebration,
      };
    }

    case "BUY_ITEM": {
      const item = SHOP.find((s) => s.id === action.id);
      if (!item || item.milestone) return state;
      if (state.rewards.owned.includes(item.id)) return state;
      if (state.rewards.points < item.cost) return state;
      return {
        ...state,
        rewards: {
          ...state.rewards,
          points: state.rewards.points - item.cost,
          owned: [...state.rewards.owned, item.id],
        },
        celebration: { type: "shop", title: `${item.label} ${item.emoji} is yours!` },
      };
    }

    case "EQUIP": {
      const item = SHOP.find((s) => s.id === action.id);
      if (!item || !state.rewards.owned.includes(item.id)) return state;
      const equipped = { ...state.rewards.equipped };
      equipped[item.slot] = equipped[item.slot] === item.id ? null : item.id;
      return { ...state, rewards: { ...state.rewards, equipped } };
    }

    case "CLEAR_CELEBRATION":
      return { ...state, celebration: null };

    case "RESET_ALL":
      return { ...initialState };

    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      const { celebration, ...toSave } = state;
      localStorage.setItem(KEY, JSON.stringify(toSave));
    } catch { /* storage full or unavailable */ }
  }, [state]);

  useEffect(() => {
    document.body.classList.toggle("no-animations", !state.settings.animations);
  }, [state.settings.animations]);

  return <StoreContext.Provider value={{ state, dispatch }}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore outside provider");
  return ctx;
}

export function exportStateJson(state) {
  const { celebration, ...data } = state;
  return JSON.stringify({ exportedAt: new Date().toISOString(), app: "Crystal Quest Academy", data }, null, 2);
}
