// Adaptive engine: logging, modality tracking, mastery, remix on struggle.
import { findConcept, unitsForSubject, SUBJECTS, ALL_UNITS } from "../content/index.js";

export const MODALITIES = ["audio", "visual", "kinesthetic", "story", "verbal", "writing"];

export function makeAttempt({ activityId, conceptId, unitId, subject, type, modality, correct, partial = false, seconds = 0 }) {
  return { activityId, conceptId, unitId, subject, type, modality,
    correct: !!correct, partial: !!partial, seconds, at: Date.now() };
}

// Success rate per modality — which way of learning works best for her.
export function modalityStats(attempts) {
  const stats = {};
  for (const m of MODALITIES) stats[m] = { total: 0, correct: 0 };
  for (const a of attempts) {
    if (!stats[a.modality]) stats[a.modality] = { total: 0, correct: 0 };
    stats[a.modality].total += 1;
    if (a.correct) stats[a.modality].correct += 1;
  }
  return Object.entries(stats)
    .filter(([, s]) => s.total > 0)
    .map(([modality, s]) => ({ modality, total: s.total, rate: s.correct / s.total }))
    .sort((a, b) => b.rate - a.rate || b.total - a.total);
}

export function preferredModalities(attempts) {
  const ranked = modalityStats(attempts).filter((m) => m.total >= 3);
  const order = ranked.map((m) => m.modality);
  // Audio-first default: her profile says musical memory is the superpower.
  for (const m of ["audio", "visual", "kinesthetic", "story", "verbal", "writing"]) {
    if (!order.includes(m)) order.push(m);
  }
  return order;
}

// Mastery: 3+ correct on a concept, across 2+ modalities, with the last 2 attempts correct.
export function conceptMastered(attempts, conceptId) {
  const rel = attempts.filter((a) => a.conceptId === conceptId);
  const correct = rel.filter((a) => a.correct);
  if (correct.length < 3) return false;
  const modalities = new Set(correct.map((a) => a.modality));
  if (modalities.size < 2) return false;
  const lastTwo = rel.slice(-2);
  return lastTwo.length === 2 && lastTwo.every((a) => a.correct);
}

export function unitMastered(attempts, unit) {
  return unit.concepts.every((c) => conceptMastered(attempts, c.id));
}

// After a wrong/incomplete answer: remix the same concept into other formats,
// starting with her strongest modalities, skipping the format that just failed.
export function remixActivities(conceptId, failedActivityId, attempts, doneIds = new Set()) {
  const found = findConcept(conceptId);
  if (!found) return [];
  const prefs = preferredModalities(attempts);
  const pool = found.concept.activities.filter((a) => a.id !== failedActivityId);
  const scored = pool.map((a) => {
    let score = prefs.indexOf(a.modality);
    if (score === -1) score = 99;
    if (doneIds.has(a.id)) score += 50; // prefer fresh formats, allow repeats if needed
    return { a, score };
  });
  scored.sort((x, y) => x.score - y.score);
  return scored.slice(0, 3).map((x) => x.a);
}

// Concepts she keeps struggling with (3+ attempts, under 50% correct).
export function struggles(attempts) {
  const byConcept = {};
  for (const a of attempts) {
    byConcept[a.conceptId] = byConcept[a.conceptId] || { total: 0, correct: 0, last: 0 };
    byConcept[a.conceptId].total += 1;
    if (a.correct) byConcept[a.conceptId].correct += 1;
    byConcept[a.conceptId].last = a.at;
  }
  return Object.entries(byConcept)
    .filter(([, s]) => s.total >= 3 && s.correct / s.total < 0.5)
    .map(([conceptId, s]) => {
      const found = findConcept(conceptId);
      return {
        conceptId,
        title: found ? found.concept.title : conceptId,
        unit: found ? found.unit.title : "",
        subject: found ? found.unit.subject : "",
        total: s.total,
        rate: s.correct / s.total,
        last: s.last,
      };
    })
    .sort((a, b) => a.rate - b.rate);
}

export function subjectProgress(attempts, subject) {
  const units = unitsForSubject(subject);
  let concepts = 0, mastered = 0;
  for (const u of units) {
    for (const c of u.concepts) {
      concepts += 1;
      if (conceptMastered(attempts, c.id)) mastered += 1;
    }
  }
  return { concepts, mastered, pct: concepts ? Math.round((mastered / concepts) * 100) : 0 };
}

export function totalMastered(attempts) {
  let n = 0;
  for (const u of ALL_UNITS) for (const c of u.concepts) if (conceptMastered(attempts, c.id)) n += 1;
  return n;
}

// Next recommended concept: weighted by subject priority (math heaviest),
// preferring earliest unmastered concept in sequence.
export function recommendNext(attempts, linearMode = true) {
  const candidates = [];
  for (const [subject, meta] of Object.entries(SUBJECTS)) {
    const units = unitsForSubject(subject);
    for (const u of units) {
      const unmastered = u.concepts.find((c) => !conceptMastered(attempts, c.id));
      if (unmastered) {
        const prog = subjectProgress(attempts, subject);
        candidates.push({
          subject, unit: u, concept: unmastered,
          // lower progress + higher weight = higher priority
          priority: meta.weight * (100 - prog.pct),
        });
        break; // only the first open unit per subject
      }
    }
  }
  candidates.sort((a, b) => b.priority - a.priority);
  return candidates[0] || null;
}

// Is a unit available under linear mode? (previous unit in subject must be mastered)
export function unitUnlocked(attempts, unit, linearMode) {
  if (!linearMode) return true;
  const units = unitsForSubject(unit.subject);
  const idx = units.findIndex((u) => u.id === unit.id);
  if (idx <= 0) return true;
  return unitMastered(attempts, units[idx - 1]);
}

export function timeSpentMinutes(attempts, sinceMs = 0) {
  const rel = sinceMs ? attempts.filter((a) => a.at >= sinceMs) : attempts;
  return Math.round(rel.reduce((s, a) => s + (a.seconds || 0), 0) / 60);
}
