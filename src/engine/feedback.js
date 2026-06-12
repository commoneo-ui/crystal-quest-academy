// Scaffolding feedback for writing and spoken explanations.
// Goal: push past short answers toward the WHY and the HOW.

const BECAUSE = /\b(because|since|so that|that is why|that's why|the reason|which means)\b/i;
const EXAMPLE = /\b(for example|like when|such as|one time|once |for instance|imagine)\b/i;
const CONCLUSION = /\b(so,|in the end|that is why|finally|overall|now i know|this shows)\b/i;
const SEQUENCE = /\b(first|then|next|after|last|finally|step)\b/i;

export function wordCount(text) {
  return (text || "").trim().split(/\s+/).filter(Boolean).length;
}

// Live structure analysis for `write` activities.
export function analyzeWriting(text, { structure = [], minWords = 15 } = {}) {
  const wc = wordCount(text);
  const checks = {
    topic: wc >= 3, // a real opening sentence exists
    because: BECAUSE.test(text),
    example: EXAMPLE.test(text),
    conclusion: CONCLUSION.test(text),
    sequence: SEQUENCE.test(text),
  };
  const missing = structure.filter((s) => !checks[s]);
  const longEnough = wc >= minWords;

  let message;
  let level; // "yay" | "scaffold" | "hmm"
  if (wc === 0) {
    level = "hmm";
    message = "Ready when you are! You can talk it out loud first, then write it down.";
  } else if (!longEnough && missing.length > 0) {
    level = "scaffold";
    message = `Good start! ${hintFor(missing[0])}`;
  } else if (missing.length > 0) {
    level = "scaffold";
    message = `You got the WHAT. ${hintFor(missing[0])}`;
  } else if (!longEnough) {
    level = "scaffold";
    message = `Almost there — can you stretch it to ${minWords} words? Add one more detail.`;
  } else {
    level = "yay";
    message = "That has a real structure — topic, reasons, the whole castle. Amazing work! 🏰";
  }
  return { wordCount: wc, checks, missing, complete: missing.length === 0 && longEnough, message, level };
}

function hintFor(part) {
  switch (part) {
    case "topic": return "Start with a topic sentence — one sentence that says your main idea.";
    case "because": return "Now tell me WHY — add a sentence with the word \"because\".";
    case "example": return "Now show me HOW — add an example, like \"for example...\" or \"one time...\".";
    case "conclusion": return "Wrap it up! Add a finishing sentence, like \"This shows...\" or \"So...\".";
    case "sequence": return "Put it in order — use words like \"first\", \"then\", and \"next\".";
    default: return "Add one more sentence to explain your thinking.";
  }
}

// Dictation / explanation analysis for `dictation` activities.
export function analyzeDictation(text, { expectedKeywords = [], minWords = 8 } = {}) {
  const wc = wordCount(text);
  const lower = (text || "").toLowerCase();
  const hit = expectedKeywords.filter((k) => lower.includes(k.toLowerCase()));
  const hasWhy = BECAUSE.test(text);
  const enoughIdeas = hit.length >= Math.max(1, Math.ceil(expectedKeywords.length / 2));

  let level, message;
  if (wc === 0) {
    level = "hmm";
    message = "Tap the mic and just say what you think — there is no wrong way to start.";
  } else if (wc < minWords) {
    level = "scaffold";
    message = "Good start! Now tell me WHY that's the answer. Add one more sentence.";
  } else if (!hasWhy && !enoughIdeas) {
    level = "scaffold";
    message = "You got the WHAT. Now explain the HOW — try using the word \"because\".";
  } else if (!enoughIdeas) {
    level = "scaffold";
    message = "Nice explaining! Can you add the key idea? Think about: " + expectedKeywords.slice(0, 2).join(", ") + "...";
  } else {
    level = "yay";
    message = "You explained the WHY — that is hero-level thinking! 🦸";
  }
  return {
    wordCount: wc,
    keywordsHit: hit,
    keywordsTotal: expectedKeywords.length,
    hasWhy,
    complete: wc >= minWords && (hasWhy || enoughIdeas),
    message,
    level,
  };
}

// Quality flag for the parent dashboard.
export function flagSample(analysis) {
  if (analysis.complete) return "strong";
  if (analysis.wordCount > 0 && (analysis.hasWhy || (analysis.keywordsHit || []).length > 0)) return "developing";
  return "needs-support";
}
