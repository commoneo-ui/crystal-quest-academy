// Text-to-speech + speech-to-text helpers (browser built-ins, free, private).

let currentUtterance = null;

export function ttsSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speak(text, rate = 0.95, onEnd) {
  if (!ttsSupported()) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate;
  u.pitch = 1.05;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find((v) => v.lang.startsWith("en") && /female|samantha|karen|zira|aria/i.test(v.name))
    || voices.find((v) => v.lang.startsWith("en"));
  if (preferred) u.voice = preferred;
  if (onEnd) u.onend = onEnd;
  currentUtterance = u;
  window.speechSynthesis.speak(u);
  return u;
}

export function stopSpeaking() {
  if (ttsSupported()) window.speechSynthesis.cancel();
  currentUtterance = null;
}

export function speakSequence(lines, rate, onLine, onDone) {
  if (!ttsSupported()) { if (onDone) onDone(); return () => {}; }
  let cancelled = false;
  let i = 0;
  const next = () => {
    if (cancelled || i >= lines.length) { if (!cancelled && onDone) onDone(); return; }
    if (onLine) onLine(i);
    speak(lines[i], rate, () => { i += 1; next(); });
  };
  next();
  return () => { cancelled = true; stopSpeaking(); };
}

// Speech-to-text (dictation). Returns null if unsupported (UI falls back to typing).
export function createRecognizer({ onResult, onEnd, onError }) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const rec = new SR();
  rec.lang = "en-CA";
  rec.continuous = true;
  rec.interimResults = true;
  rec.onresult = (e) => {
    let finalText = "";
    let interim = "";
    for (let i = 0; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finalText += r[0].transcript + " ";
      else interim += r[0].transcript;
    }
    onResult(finalText.trim(), interim.trim());
  };
  rec.onend = () => onEnd && onEnd();
  rec.onerror = (e) => onError && onError(e);
  return rec;
}

export function dictationSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}
