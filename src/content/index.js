import mathCore from "./math-core.js";
import mathGrade7 from "./math-grade7.js";
import literacy from "./literacy.js";
import otherSubjects from "./other-subjects.js";

export const SUBJECTS = {
  math: { label: "Math Quest", emoji: "🔢", color: "var(--purple-soft)", weight: 3,
    blurb: "Crystals, dragons and number magic" },
  literacy: { label: "Word World", emoji: "📖", color: "var(--pink-soft)", weight: 3,
    blurb: "Reading, spelling and hero-level explaining" },
  science: { label: "Science Lab", emoji: "🔬", color: "var(--mint-soft)", weight: 1,
    blurb: "Ecosystems, heat, structures and Earth" },
  social: { label: "Time Travelers", emoji: "🍁", color: "var(--gold-soft)", weight: 1,
    blurb: "The story of Canada" },
  health: { label: "Wellness", emoji: "💗", color: "var(--sky-soft)", weight: 1,
    blurb: "Feelings, friendships and goals" },
  pe: { label: "Move!", emoji: "🏃‍♀️", color: "var(--mint-soft)", weight: 1,
    blurb: "Dance, stretch and power up" },
  arts: { label: "Art Studio", emoji: "🎨", color: "var(--pink-soft)", weight: 1,
    blurb: "Art and music magic" },
};

export const ALL_UNITS = [...mathCore, ...mathGrade7, ...literacy, ...otherSubjects]
  .sort((a, b) => (a.subject === b.subject ? a.order - b.order : 0));

export function unitsForSubject(subject) {
  return ALL_UNITS.filter((u) => u.subject === subject).sort((a, b) => a.order - b.order);
}

export function findUnit(unitId) {
  return ALL_UNITS.find((u) => u.id === unitId);
}

export function findConcept(conceptId) {
  for (const u of ALL_UNITS) {
    const c = u.concepts.find((c) => c.id === conceptId);
    if (c) return { unit: u, concept: c };
  }
  return null;
}

export function findActivity(activityId) {
  for (const u of ALL_UNITS) {
    for (const c of u.concepts) {
      const a = c.activities.find((a) => a.id === activityId);
      if (a) return { unit: u, concept: c, activity: a };
    }
  }
  return null;
}

export const TOTALS = (() => {
  let concepts = 0, activities = 0;
  for (const u of ALL_UNITS) {
    concepts += u.concepts.length;
    for (const c of u.concepts) activities += c.activities.length;
  }
  return { units: ALL_UNITS.length, concepts, activities };
})();
