import { useEffect, useMemo, useRef, useState } from "react";
import { speak, stopSpeaking, speakSequence, createRecognizer, dictationSupported } from "../engine/speech.js";
import { startBeat, rewardChime } from "../engine/audio.js";
import { analyzeWriting, analyzeDictation, flagSample } from "../engine/feedback.js";
import { useStore } from "../state/store.jsx";

function SpeakBtn({ text, rate }) {
  return (
    <button className="btn-small" title="Read it to me" onClick={() => speak(text, rate)}>
      🔊 Read it
    </button>
  );
}

function useTtsRate() {
  const { state } = useStore();
  return state.settings.ttsRate;
}

function Feedback({ fb }) {
  if (!fb) return null;
  return <div className={`feedback-pop ${fb.level}`}>{fb.text}</div>;
}

/* ---------- Multiple choice (also used inside stories/chants/readings) ---------- */
export function MCQuestion({ q, onAnswer, rate }) {
  const [picked, setPicked] = useState(null);
  const [locked, setLocked] = useState(false);
  const correct = picked === q.answer;

  const choose = (i) => {
    if (locked) return;
    setPicked(i);
    setLocked(true);
    if (i === q.answer) rewardChime();
    setTimeout(() => onAnswer(i === q.answer), i === q.answer ? 1200 : 2200);
  };

  return (
    <div>
      <div className="spread">
        <h3>{q.question}</h3>
        <SpeakBtn text={q.question + ". " + q.options.join(". ")} rate={rate} />
      </div>
      {q.options.map((opt, i) => (
        <button
          key={i}
          className={
            "option-btn" +
            (picked === i ? (i === q.answer ? " correct" : " wrong") : "") +
            (locked && i === q.answer ? " correct" : "")
          }
          onClick={() => choose(i)}
        >
          {String.fromCharCode(65 + i)}. {opt}
        </button>
      ))}
      {locked && (
        <Feedback fb={{
          level: correct ? "yay" : "hmm",
          text: correct ? "Yes! " + (q.explain || "") : "Not quite — " + (q.explain || "the highlighted one is right."),
        }} />
      )}
    </div>
  );
}

export function MCActivity({ activity, onDone }) {
  const rate = useTtsRate();
  return <MCQuestion q={activity} rate={rate} onAnswer={(correct) => onDone({ correct })} />;
}

/* ---------- Fill in the blank ---------- */
export function FillActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const parts = activity.sentence.split("___");
  const [vals, setVals] = useState(activity.answers.map(() => ""));
  const [fb, setFb] = useState(null);
  const [tries, setTries] = useState(0);

  const check = () => {
    const ok = activity.answers.every((a, i) => {
      const v = vals[i].trim().toLowerCase();
      return v === a.value.toLowerCase() || (a.accept || []).some((x) => x.toLowerCase() === v);
    });
    if (ok) {
      rewardChime();
      setFb({ level: "yay", text: "Perfect! ✨" });
      setTimeout(() => onDone({ correct: true }), 1100);
    } else if (tries === 0) {
      setTries(1);
      setFb({ level: "scaffold", text: activity.hint ? "Hint: " + activity.hint : "Close! Check your spelling and try once more." });
    } else {
      setFb({ level: "hmm", text: `The answer was: ${activity.answers.map((a) => a.value).join(", ")}. You'll see this again a new way!` });
      setTimeout(() => onDone({ correct: false }), 2200);
    }
  };

  return (
    <div>
      <div className="spread">
        <p style={{ fontSize: "1.15rem" }}>
          {parts.map((p, i) => (
            <span key={i}>
              {p}
              {i < activity.answers.length && (
                <input
                  className="fill-blank-input"
                  value={vals[i]}
                  onChange={(e) => setVals(vals.map((v, j) => (j === i ? e.target.value : v)))}
                  aria-label={"blank " + (i + 1)}
                />
              )}
            </span>
          ))}
        </p>
        <SpeakBtn text={activity.sentence.replaceAll("___", "blank")} rate={rate} />
      </div>
      <button className="btn-primary" onClick={check} disabled={vals.some((v) => !v.trim())}>Check ✓</button>
      <Feedback fb={fb} />
    </div>
  );
}

/* ---------- Drag & drop (tap-to-place, tablet friendly) ---------- */
export function DragDropActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const [picked, setPicked] = useState(null);
  const [placed, setPlaced] = useState({}); // itemId -> targetId
  const [result, setResult] = useState(null);

  const place = (targetId) => {
    if (!picked || result) return;
    setPlaced({ ...placed, [picked]: targetId });
    setPicked(null);
  };

  const allPlaced = activity.items.every((i) => placed[i.id]);

  const check = () => {
    const ok = activity.items.every((i) => {
      const t = activity.targets.find((t) => t.id === placed[i.id]);
      return t && t.accepts.includes(i.id);
    });
    setResult(ok ? "right" : "oops");
    if (ok) rewardChime();
    setTimeout(() => onDone({ correct: ok }), ok ? 1300 : 2400);
  };

  return (
    <div>
      <div className="spread">
        <p>{activity.instructions} <em>(Tap a tile, then tap where it goes!)</em></p>
        <SpeakBtn text={activity.instructions} rate={rate} />
      </div>
      <div className="row" style={{ marginBottom: 14 }}>
        {activity.items.map((item) => (
          <span
            key={item.id}
            className={"dd-item" + (picked === item.id ? " picked" : "") + (placed[item.id] ? " used" : "")}
            onClick={() => setPicked(picked === item.id ? null : item.id)}
          >
            {item.label}
          </span>
        ))}
      </div>
      <div className="grid-2">
        {activity.targets.map((t) => {
          const inside = activity.items.filter((i) => placed[i.id] === t.id);
          let cls = "dd-target";
          if (picked) cls += " flash";
          if (result) {
            const allRight = inside.every((i) => t.accepts.includes(i.id));
            cls += allRight && inside.length ? " right" : inside.length ? " oops" : "";
          }
          return (
            <div key={t.id} className={cls} onClick={() => place(t.id)}>
              <strong>{t.label}</strong>
              <div className="row" style={{ marginTop: 6 }}>
                {inside.map((i) => (
                  <span key={i.id} className="dd-item" onClick={(e) => {
                    e.stopPropagation();
                    if (!result) { const p = { ...placed }; delete p[i.id]; setPlaced(p); }
                  }}>{i.label}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 14 }}>
        <button className="btn-primary" onClick={check} disabled={!allPlaced || !!result}>Check ✓</button>
      </div>
      {result === "oops" && <Feedback fb={{ level: "hmm", text: "Some tiles are in the wrong spot — we'll try this idea another way!" }} />}
      {result === "right" && <Feedback fb={{ level: "yay", text: "Sorted like a pro! ✨" }} />}
    </div>
  );
}

/* ---------- Matching pairs ---------- */
export function MatchActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const left = useMemo(() => activity.pairs.map((p, i) => ({ id: "L" + i, label: p[0], pair: i })), [activity]);
  const right = useMemo(() => {
    const arr = activity.pairs.map((p, i) => ({ id: "R" + i, label: p[1], pair: i }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [activity]);
  const [sel, setSel] = useState(null);
  const [matched, setMatched] = useState({});
  const [misses, setMisses] = useState(0);
  const [shake, setShake] = useState(null);

  const clickCard = (card) => {
    if (matched[card.id]) return;
    if (!sel) { setSel(card); return; }
    if (sel.id === card.id) { setSel(null); return; }
    if (sel.id[0] === card.id[0]) { setSel(card); return; }
    if (sel.pair === card.pair) {
      const m = { ...matched, [sel.id]: true, [card.id]: true };
      setMatched(m);
      setSel(null);
      rewardChime();
      if (Object.keys(m).length === activity.pairs.length * 2) {
        const correct = misses <= Math.max(1, Math.floor(activity.pairs.length / 2));
        setTimeout(() => onDone({ correct, partial: !correct }), 1100);
      }
    } else {
      setMisses(misses + 1);
      setShake(card.id);
      setTimeout(() => setShake(null), 500);
      setSel(null);
    }
  };

  const Card = ({ card }) => (
    <button
      className={"option-btn" + (matched[card.id] ? " correct" : sel?.id === card.id ? " selected" : shake === card.id ? " wrong" : "")}
      style={{ marginBottom: 8 }}
      onClick={() => clickCard(card)}
    >
      {card.label}
    </button>
  );

  return (
    <div>
      <div className="spread">
        <p>{activity.instructions}</p>
        <SpeakBtn text={activity.instructions} rate={rate} />
      </div>
      <div className="grid-2">
        <div>{left.map((c) => <Card key={c.id} card={c} />)}</div>
        <div>{right.map((c) => <Card key={c.id} card={c} />)}</div>
      </div>
    </div>
  );
}

/* ---------- Rhythm chant ---------- */
export function ChantActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const [activeLine, setActiveLine] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState("chant"); // chant -> question
  const stopRef = useRef({ beat: null, seq: null });

  const play = () => {
    if (playing) return;
    setPlaying(true);
    const lines = [...activity.lines, ...activity.lines]; // repeat twice
    stopRef.current.beat = startBeat(activity.bpm || 95);
    stopRef.current.seq = speakSequence(
      lines,
      Math.min(rate, 0.9),
      (i) => setActiveLine(i % activity.lines.length),
      () => {
        stopRef.current.beat?.();
        setPlaying(false);
        setActiveLine(-1);
      }
    );
  };

  const stopAll = () => {
    stopRef.current.beat?.();
    stopRef.current.seq?.();
    stopSpeaking();
    setPlaying(false);
    setActiveLine(-1);
  };

  useEffect(() => () => stopAll(), []);

  if (phase === "question" && activity.checkQuestion) {
    return <MCQuestion q={activity.checkQuestion} rate={rate} onAnswer={(c) => onDone({ correct: c })} />;
  }

  return (
    <div className="center">
      <p>{activity.intro || "Chant along with the beat! It plays twice."}</p>
      <div style={{ margin: "12px 0" }}>
        {activity.lines.map((l, i) => (
          <div key={i} className={"chant-line" + (activeLine === i ? " active" : "")}>🎵 {l}</div>
        ))}
      </div>
      <div className="row" style={{ justifyContent: "center" }}>
        {!playing
          ? <button className="btn-primary" onClick={play}>▶️ Play the chant</button>
          : <button onClick={stopAll}>⏹ Stop</button>}
        <button
          className="btn-mint"
          onClick={() => { stopAll(); activity.checkQuestion ? setPhase("question") : onDone({ correct: true }); }}
        >
          I chanted it! Next →
        </button>
      </div>
    </div>
  );
}

/* ---------- Story scenario ---------- */
export function StoryActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState([]);
  const p = activity.pages[page];
  const isLast = page === activity.pages.length - 1;

  const finish = (newAnswers) => {
    const qs = activity.pages.filter((pg) => pg.question).length;
    const right = newAnswers.filter(Boolean).length;
    onDone({ correct: qs === 0 || right === qs, partial: right > 0 && right < qs });
  };

  return (
    <div>
      <div className="reading-passage">
        <p>{p.text}</p>
      </div>
      <SpeakBtn text={p.text} rate={rate} />
      <div style={{ marginTop: 16 }}>
        {p.question ? (
          <MCQuestion
            key={page}
            q={p.question}
            rate={rate}
            onAnswer={(c) => {
              const na = [...answers, c];
              setAnswers(na);
              isLast ? finish(na) : setPage(page + 1);
            }}
          />
        ) : (
          <button className="btn-primary" onClick={() => (isLast ? finish(answers) : setPage(page + 1))}>
            {isLast ? "The End ✨" : "Next page →"}
          </button>
        )}
      </div>
      <p className="center" style={{ opacity: 0.6 }}>Page {page + 1} of {activity.pages.length}</p>
    </div>
  );
}

/* ---------- Reading comprehension with slow-down prompts ---------- */
export function ReadingActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const [revealed, setRevealed] = useState(1);
  const [phase, setPhase] = useState("read");
  const [qIndex, setQIndex] = useState(0);
  const [right, setRight] = useState(0);
  const startRef = useRef(Date.now());
  const [slowWarn, setSlowWarn] = useState(false);

  const reveal = () => {
    // rushing check: ~150 wpm reading speed floor for the revealed paragraph
    const words = activity.passage[revealed - 1].split(/\s+/).length;
    const minSeconds = Math.max(4, (words / 170) * 60 * 0.5);
    const elapsed = (Date.now() - startRef.current) / 1000;
    if (elapsed < minSeconds && !slowWarn) {
      setSlowWarn(true);
      return;
    }
    setSlowWarn(false);
    startRef.current = Date.now();
    if (revealed < activity.passage.length) setRevealed(revealed + 1);
    else setPhase("questions");
  };

  if (phase === "questions") {
    const q = activity.questions[qIndex];
    const isLast = qIndex === activity.questions.length - 1;
    return (
      <div>
        {q.detail && <span className="badge pink">🔍 Detail Detective — look closely!</span>}
        <MCQuestion
          key={qIndex}
          q={q}
          rate={rate}
          onAnswer={(c) => {
            const r = right + (c ? 1 : 0);
            if (isLast) {
              const total = activity.questions.length;
              onDone({ correct: r === total, partial: r > 0 && r < total });
            } else {
              setRight(r);
              setQIndex(qIndex + 1);
            }
          }}
        />
        <p style={{ opacity: 0.6 }}>Question {qIndex + 1} of {activity.questions.length}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="reading-passage">
        {activity.passage.slice(0, revealed).map((para, i) => (
          <p key={i} className={i < revealed - 1 ? "dimmed" : ""}>{para}</p>
        ))}
      </div>
      <div className="row">
        <SpeakBtn text={activity.passage[revealed - 1]} rate={rate} />
        <button className="btn-primary" onClick={reveal}>
          {revealed < activity.passage.length ? "Next part →" : "I'm ready for questions!"}
        </button>
      </div>
      {slowWarn && (
        <Feedback fb={{ level: "scaffold", text: "Whoa, speedy! 🐢 Read that part one more time — a detail question is hiding in there. Then tap again." }} />
      )}
    </div>
  );
}

/* ---------- Dictation (speak or type an explanation) ---------- */
export function DictationActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const [text, setText] = useState("");
  const [interim, setInterim] = useState("");
  const [listening, setListening] = useState(false);
  const [fb, setFb] = useState(null);
  const [tries, setTries] = useState(0);
  const recRef = useRef(null);

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    const rec = createRecognizer({
      onResult: (finalText, interimText) => { if (finalText) setText(finalText); setInterim(interimText); },
      onEnd: () => setListening(false),
      onError: () => setListening(false),
    });
    if (!rec) { setFb({ level: "scaffold", text: "The mic isn't available in this browser — typing works too!" }); return; }
    recRef.current = rec;
    rec.start();
    setListening(true);
  };

  useEffect(() => () => recRef.current?.stop(), []);

  const submit = () => {
    const analysis = analyzeDictation(text, activity);
    if (analysis.complete) {
      rewardChime();
      setFb({ level: "yay", text: analysis.message });
      setTimeout(() => onDone({
        correct: true,
        sample: { kind: "dictation", prompt: activity.prompt, text, flag: flagSample(analysis), activityId: activity.id },
      }), 1400);
    } else if (tries < 2) {
      setTries(tries + 1);
      setFb({ level: "scaffold", text: analysis.message });
    } else {
      setFb({ level: "hmm", text: "Here's one way to say it: \"" + activity.modelAnswer + "\" — listen, then we'll see this idea again!" });
      speak(activity.modelAnswer, rate);
      setTimeout(() => onDone({
        correct: false, partial: analysis.wordCount > 0,
        sample: { kind: "dictation", prompt: activity.prompt, text, flag: flagSample(analysis), activityId: activity.id },
      }), 5000);
    }
  };

  return (
    <div>
      <div className="spread">
        <p style={{ fontSize: "1.1rem" }}>{activity.prompt}</p>
        <SpeakBtn text={activity.prompt} rate={rate} />
      </div>
      <div className="row" style={{ marginBottom: 10 }}>
        <button className={listening ? "btn-gold" : "btn-mint"} onClick={toggleMic}>
          {listening ? "🎙️ Listening... (tap to stop)" : "🎤 Speak your answer"}
        </button>
        {!dictationSupported() && <span className="badge">Typing mode</span>}
      </div>
      <textarea
        className="write-box"
        placeholder="Say it with the mic, or type here..."
        value={listening && interim ? text + " " + interim : text}
        onChange={(e) => setText(e.target.value)}
      />
      <div style={{ marginTop: 10 }}>
        <button className="btn-primary" onClick={submit} disabled={!text.trim()}>Done — check my answer ✓</button>
      </div>
      <Feedback fb={fb} />
    </div>
  );
}

/* ---------- Structured writing with live feedback ---------- */
export function WriteActivity({ activity, onDone }) {
  const rate = useTtsRate();
  const [text, setText] = useState("");
  const [fb, setFb] = useState(null);
  const [tries, setTries] = useState(0);
  const analysis = analyzeWriting(text, activity);

  const labels = { topic: "Topic sentence", because: "A \"because\"", example: "An example", conclusion: "Wrap-up", sequence: "Order words" };

  const submit = () => {
    if (analysis.complete) {
      rewardChime();
      setFb({ level: "yay", text: analysis.message });
      setTimeout(() => onDone({
        correct: true,
        sample: { kind: "writing", prompt: activity.prompt, text, flag: flagSample(analysis), activityId: activity.id },
      }), 1400);
    } else if (tries < 2) {
      setTries(tries + 1);
      setFb({ level: "scaffold", text: analysis.message });
    } else {
      setFb({ level: "hmm", text: "Great effort — writing is hard work and you did it! We'll build this skill again soon." });
      setTimeout(() => onDone({
        correct: false, partial: analysis.wordCount >= 5,
        sample: { kind: "writing", prompt: activity.prompt, text, flag: flagSample(analysis), activityId: activity.id },
      }), 2000);
    }
  };

  return (
    <div>
      <div className="spread">
        <p style={{ fontSize: "1.1rem" }}>{activity.prompt}</p>
        <SpeakBtn text={activity.prompt} rate={rate} />
      </div>
      <div className="row" style={{ marginBottom: 8 }}>
        {(activity.structure || []).map((s) => (
          <span key={s} className={"badge " + (analysis.checks[s] ? "mint" : "")}>
            {analysis.checks[s] ? "✓ " : "○ "}{labels[s] || s}
          </span>
        ))}
        <span className={"badge " + (analysis.wordCount >= (activity.minWords || 15) ? "mint" : "")}>
          {analysis.wordCount}/{activity.minWords || 15} words
        </span>
      </div>
      <textarea className="write-box" value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Write here... (you can say it out loud first!)" />
      <div style={{ marginTop: 10 }}>
        <button className="btn-primary" onClick={submit} disabled={analysis.wordCount === 0}>Done ✓</button>
      </div>
      <Feedback fb={fb} />
    </div>
  );
}

export const ACTIVITY_COMPONENTS = {
  mc: MCActivity,
  fill: FillActivity,
  dragdrop: DragDropActivity,
  match: MatchActivity,
  chant: ChantActivity,
  story: StoryActivity,
  reading: ReadingActivity,
  dictation: DictationActivity,
  write: WriteActivity,
};

export const TYPE_LABELS = {
  mc: "Quiz", fill: "Fill the blank", dragdrop: "Sort it", match: "Match up",
  chant: "Chant it", story: "Story quest", reading: "Reading quest",
  dictation: "Say it out loud", write: "Write it",
};
