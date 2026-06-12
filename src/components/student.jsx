import { useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "../state/store.jsx";
import { SUBJECTS, unitsForSubject, findConcept } from "../content/index.js";
import { ACTIVITY_COMPONENTS, TYPE_LABELS } from "./activities.jsx";
import { remixActivities, conceptMastered, unitUnlocked, totalMastered, recommendNext, subjectProgress } from "../engine/adaptive.js";
import { COMPANIONS, STAGE_NAMES, SHOP, stageFor, nextStickerAt } from "../engine/rewards.js";
import { speak } from "../engine/speech.js";

/* ---------- Avatar ---------- */
export function Avatar({ size = "5rem" }) {
  const { state } = useStore();
  const { profile, rewards, attempts = [] } = { ...state, attempts: state.attempts };
  if (!profile) return null;
  const comp = COMPANIONS.find((c) => c.id === profile.companion) || COMPANIONS[0];
  const stage = stageFor(totalMastered(state.attempts));
  const eq = rewards.equipped;
  const item = (slot) => SHOP.find((s) => s.id === eq[slot]);
  const colorItem = item("color");
  const hat = item("hat");
  const acc = item("accessory");

  return (
    <div className="center">
      <div
        className={"avatar-stage" + (state.settings.animations ? " bounce" : "")}
        style={{
          fontSize: size,
          background: colorItem?.value || "transparent",
          borderRadius: "50%",
          display: "inline-block",
          padding: colorItem ? "14px" : 0,
          position: "relative",
          lineHeight: 1.1,
        }}
      >
        {hat && <span style={{ position: "absolute", top: "-0.55em", left: "50%", transform: "translateX(-50%)", fontSize: "0.45em" }}>{hat.emoji}</span>}
        <span>{comp.stages[stage]}</span>
        {acc && <span style={{ position: "absolute", bottom: "-0.1em", right: "-0.35em", fontSize: "0.5em" }}>{acc.emoji}</span>}
      </div>
      <div>
        <strong>{profile.companionName}</strong>{" "}
        <span className="badge gold">{STAGE_NAMES[stage]}</span>
      </div>
    </div>
  );
}

/* ---------- Onboarding ---------- */
export function Onboarding() {
  const { dispatch } = useStore();
  const [name, setName] = useState("");
  const [companion, setCompanion] = useState("cat");
  const [companionName, setCompanionName] = useState("");

  return (
    <div className="card center" style={{ maxWidth: 560, margin: "40px auto" }}>
      <h1>✨ Welcome to Crystal Quest Academy! ✨</h1>
      <p>Pick your learning companion — they grow as you learn!</p>
      <div className="row" style={{ justifyContent: "center" }}>
        {COMPANIONS.map((c) => (
          <button key={c.id} className={companion === c.id ? "btn-primary" : ""} onClick={() => setCompanion(c.id)}>
            <span style={{ fontSize: "2rem" }}>{c.stages[1]}</span><br />{c.label}
          </button>
        ))}
      </div>
      <p style={{ marginTop: 18 }}>
        Your name:{" "}
        <input className="fill-blank-input" style={{ width: 180 }} value={name} onChange={(e) => setName(e.target.value)} />
      </p>
      <p>
        Companion's name:{" "}
        <input className="fill-blank-input" style={{ width: 180 }} value={companionName} onChange={(e) => setCompanionName(e.target.value)} />
      </p>
      <button
        className="btn-primary"
        disabled={!name.trim() || !companionName.trim()}
        onClick={() => dispatch({ type: "CREATE_PROFILE", profile: { name: name.trim(), companion, companionName: companionName.trim() } })}
      >
        Start the adventure! 🚀
      </button>
    </div>
  );
}

/* ---------- Celebration toast ---------- */
export function CelebrationToast() {
  const { state, dispatch } = useStore();
  useEffect(() => {
    if (state.celebration) {
      const t = setTimeout(() => dispatch({ type: "CLEAR_CELEBRATION" }), 4000);
      return () => clearTimeout(t);
    }
  }, [state.celebration, dispatch]);
  if (!state.celebration) return null;
  return (
    <div
      style={{ position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)", zIndex: 60, maxWidth: "92vw" }}
      className="feedback-pop yay"
      onClick={() => dispatch({ type: "CLEAR_CELEBRATION" })}
    >
      🎉 {state.celebration.title}
    </div>
  );
}

/* ---------- Break overlay (ADHD chunking) ---------- */
export function BreakOverlay({ onClose }) {
  const [secondsLeft, setSecondsLeft] = useState(60);
  const moves = useMemo(() => [
    "Stand up and do your favourite dance move 10 times! 🪩",
    "Stretch up tall like a dragon waking up... 5 big breaths 🐉",
    "Do 10 star jumps like a pop star on stage! ⭐",
    "Pretend to be a cat: big slow stretch, then 5 silent jumps 🐱",
    "March around the room to your favourite song chorus 🎶",
  ], []);
  const move = useMemo(() => moves[Math.floor(Math.random() * moves.length)], [moves]);

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="break-overlay">
      <div>
        <h1>🌟 Brain break! 🌟</h1>
        <p style={{ fontSize: "1.3rem" }}>{move}</p>
        <p style={{ fontSize: "2.5rem", fontFamily: "var(--font-fun)" }}>{secondsLeft}s</p>
        <button className="btn-gold" onClick={onClose}>
          {secondsLeft === 0 ? "Back to the quest! →" : "I'm ready early →"}
        </button>
      </div>
    </div>
  );
}

/* ---------- Activity player with adaptive remix ---------- */
export function ActivityPlayer({ unit, concept, startActivity, onExit }) {
  const { state, dispatch } = useStore();
  const [queue, setQueue] = useState([startActivity]);
  const [idx, setIdx] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [showBreak, setShowBreak] = useState(false);
  const [done, setDone] = useState(false);
  const startTime = useRef(Date.now());
  const sessionStart = useRef(Date.now());

  const activity = queue[idx];

  const handleDone = (result) => {
    const seconds = Math.min(900, Math.round((Date.now() - startTime.current) / 1000));
    dispatch({
      type: "RECORD_RESULT",
      activity, concept, unit, seconds,
      result: { correct: !!result.correct, partial: !!result.partial },
      sample: result.sample,
    });

    let newQueue = queue;
    if (!result.correct) {
      // ADAPTIVE REMIX: same concept, different formats, her best modalities first
      const doneIds = new Set([...Object.keys(state.doneActivities), ...queue.map((a) => a.id)]);
      const remixes = remixActivities(concept.id, activity.id, state.attempts, doneIds);
      const upcoming = new Set(queue.slice(idx + 1).map((a) => a.id));
      newQueue = [...queue, ...remixes.filter((a) => !upcoming.has(a.id))];
      setQueue(newQueue);
    }

    const nextCount = completedCount + 1;
    setCompletedCount(nextCount);
    startTime.current = Date.now();

    const minutesIn = (Date.now() - sessionStart.current) / 60000;
    const moreToDo = idx + 1 < newQueue.length;

    if (!moreToDo) {
      setDone(true);
    } else if (minutesIn >= state.settings.chunkMinutes || nextCount % 3 === 0) {
      sessionStart.current = Date.now();
      setShowBreak(true);
      setIdx(idx + 1);
    } else {
      setIdx(idx + 1);
    }
  };

  if (done) {
    const mastered = conceptMastered(state.attempts, concept.id);
    return (
      <div className="card center">
        <h2>{mastered ? "🏆 Concept mastered!" : "✨ Awesome session!"}</h2>
        <p>{mastered
          ? `${concept.title} is now part of your power collection!`
          : `You worked hard on ${concept.title}. It gets easier every time you see it!`}</p>
        <Avatar />
        <div className="row" style={{ justifyContent: "center", marginTop: 12 }}>
          <button className="btn-primary" onClick={onExit}>Back to the map 🗺️</button>
        </div>
      </div>
    );
  }

  const Comp = ACTIVITY_COMPONENTS[activity.type];
  return (
    <div>
      {showBreak && <BreakOverlay onClose={() => setShowBreak(false)} />}
      <div className="spread" style={{ marginBottom: 8 }}>
        <button className="btn-small" onClick={onExit}>← Map</button>
        <span className="badge">{TYPE_LABELS[activity.type]}</span>
        <span className="badge pink">{idx + 1} of {queue.length}</span>
      </div>
      <div className="card">
        <h2>{activity.title}</h2>
        {Comp ? <Comp key={activity.id} activity={activity} onDone={handleDone} /> : <p>Unknown activity type.</p>}
      </div>
    </div>
  );
}

/* ---------- Concept list within a unit ---------- */
export function UnitView({ unit, onBack, onPlay }) {
  const { state } = useStore();
  return (
    <div>
      <div className="spread">
        <button className="btn-small" onClick={onBack}>← Subjects</button>
        <h1>{unit.emoji} {unit.title}</h1>
        <span className="badge">{unit.gradeLevel === 7 ? "Grade 7" : "Power-up level"}</span>
      </div>
      <p>{unit.description}</p>
      {unit.concepts.map((c) => {
        const mastered = conceptMastered(state.attempts, c.id);
        const attempts = state.attempts.filter((a) => a.conceptId === c.id).length;
        return (
          <div key={c.id} className="card spread">
            <div>
              <h3>{mastered ? "🏆 " : ""}{c.title}</h3>
              <small>{c.activities.length} ways to learn it {attempts > 0 ? `· tried ${attempts} times` : ""}</small>
            </div>
            <button className={mastered ? "btn-mint" : "btn-primary"} onClick={() => onPlay(c)}>
              {mastered ? "Play again" : attempts > 0 ? "Keep going!" : "Start ✨"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Reward shop ---------- */
export function Shop({ onBack }) {
  const { state, dispatch } = useStore();
  const { points, stickers, owned, equipped } = state.rewards;
  const slots = [
    ["hat", "Hats & headwear"], ["accessory", "Accessories"],
    ["color", "Colours"], ["background", "Worlds (BIG unlocks)"],
  ];
  return (
    <div>
      <div className="spread">
        <button className="btn-small" onClick={onBack}>← Map</button>
        <h1>🛍️ Companion Boutique</h1>
        <span className="badge gold">💎 {points} points</span>
      </div>
      <div className="card center">
        <Avatar size="6rem" />
        <p>Next sticker at 💎 {nextStickerAt(state.rewards.lifetimePoints)} lifetime points</p>
        <div className="sticker-shelf" style={{ justifyContent: "center" }}>
          {stickers.length ? stickers.map((s, i) => <span key={i}>{s}</span>) : <small>Earn stickers by completing activities!</small>}
        </div>
      </div>
      {slots.map(([slot, label]) => (
        <div key={slot} className="card">
          <h3>{label}</h3>
          <div className="grid-2" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))" }}>
            {SHOP.filter((s) => s.slot === slot).map((item) => {
              const isOwned = owned.includes(item.id);
              const isEquipped = equipped[item.slot] === item.id;
              const canBuy = !item.milestone && points >= item.cost;
              return (
                <div
                  key={item.id}
                  className={"shop-item" + (isEquipped ? " equipped" : isOwned ? " owned" : !item.milestone && !canBuy ? " cant" : item.milestone && !isOwned ? " cant" : "")}
                  onClick={() => {
                    if (isOwned) dispatch({ type: "EQUIP", id: item.id });
                    else if (!item.milestone && canBuy) dispatch({ type: "BUY_ITEM", id: item.id });
                  }}
                >
                  <div style={{ fontSize: "2rem" }}>{item.emoji}</div>
                  <div><strong>{item.label}</strong></div>
                  <small>
                    {isEquipped ? "Wearing it! ✓" : isOwned ? "Tap to wear" :
                      item.milestone ? "🔒 Master a " + (state.settings.milestoneBasis === "unit" ? "unit" : "concept") + " to unlock!" :
                      `💎 ${item.cost}`}
                  </small>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Student home: subject map ---------- */
export function StudentHome({ onOpenUnit, onOpenShop, onPlayConcept }) {
  const { state } = useStore();
  const [subject, setSubject] = useState(null);
  const rec = recommendNext(state.attempts, state.settings.linearMode);

  if (subject) {
    const units = unitsForSubject(subject);
    return (
      <div>
        <div className="spread">
          <button className="btn-small" onClick={() => setSubject(null)}>← Map</button>
          <h1>{SUBJECTS[subject].emoji} {SUBJECTS[subject].label}</h1>
        </div>
        {units.map((u) => {
          const unlocked = unitUnlocked(state.attempts, u, state.settings.linearMode);
          const masteredCount = u.concepts.filter((c) => conceptMastered(state.attempts, c.id)).length;
          return (
            <div
              key={u.id}
              className={"card subject-tile spread" + (unlocked ? "" : " locked")}
              onClick={() => unlocked && onOpenUnit(u)}
            >
              <div>
                <h3>{u.emoji} {u.title} {unlocked ? "" : "🔒"}</h3>
                <small>{u.description}</small>
              </div>
              <div style={{ minWidth: 130 }}>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${(masteredCount / u.concepts.length) * 100}%` }} /></div>
                <small>{masteredCount}/{u.concepts.length} mastered</small>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <div className="card spread">
        <Avatar />
        <div style={{ flex: 1, minWidth: 220 }}>
          <h1>Hi {state.profile.name}! 🌟</h1>
          <p>💎 {state.rewards.points} points · {state.rewards.stickers.length} stickers</p>
          {rec && (
            <button
              className="btn-gold"
              onClick={() => {
                speak(`Today's quest: ${rec.concept.title}!`, state.settings.ttsRate);
                onPlayConcept(rec.unit, rec.concept);
              }}
            >
              ⚡ Today's quest: {rec.concept.title} →
            </button>
          )}
        </div>
        <button className="btn-mint" onClick={onOpenShop}>🛍️ Boutique</button>
      </div>
      <div className="grid-2">
        {Object.entries(SUBJECTS).map(([id, meta]) => {
          const prog = subjectProgress(state.attempts, id);
          return (
            <div key={id} className="subject-tile" style={{ background: meta.color }} onClick={() => setSubject(id)}>
              <h2>{meta.emoji} {meta.label}</h2>
              <p style={{ margin: "4px 0" }}><small>{meta.blurb}</small></p>
              <div className="row">
                <div className="bar-track"><div className="bar-fill" style={{ width: `${prog.pct}%` }} /></div>
                <small>{prog.pct}%</small>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
