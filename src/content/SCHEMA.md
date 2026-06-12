# Content schema

Every content file exports a default array of UNIT objects. Units belong to a subject.

```js
export default [
  {
    id: "math-u1",            // unique, kebab-case, prefixed by subject
    subject: "math",          // math | literacy | science | social | health | pe | arts
    title: "Number Rescue",   // kid-facing, themed (dragons, cats, magic, demigod quests)
    emoji: "🔢",
    gradeLevel: 5,            // 5, 6, or 7 — bridge units are 5/6
    order: 1,                 // sequence within subject
    description: "One kid-facing sentence.",
    albertaOutcome: "Short plain note of the Alberta outcome(s) this maps to.",
    concepts: [ CONCEPT, ... ]
  }
]
```

CONCEPT:
```js
{
  id: "math-u1-c1",
  title: "Multiplication Facts to 12",
  activities: [ ACTIVITY, ... ]   // 4+ activities in DIFFERENT modalities
}
```

ACTIVITY — common fields: `id` (unique), `type`, `modality`, `title`.
Modalities: "audio" (chants/songs), "visual" (matching), "story", "verbal" (mc, fill, reading), "kinesthetic" (drag-drop), "writing".

Types:

1. `mc` (multiple choice) — modality "verbal" or "story":
```js
{ id, type: "mc", modality: "verbal", title, question, options: ["a","b","c","d"],
  answer: 0, explain: "Why the answer is right, kid language." }
```

2. `fill` (fill in the blank). Use `___` for each blank, answers in order. `accept` = extra accepted spellings:
```js
{ id, type: "fill", modality: "verbal", title,
  sentence: "3/4 and 6/8 are ___ fractions.",
  answers: [{ value: "equivalent", accept: ["equal", "equivilent"] }],
  hint: "They look different but are worth the same." }
```

3. `dragdrop` — tap-to-place. Items get placed onto targets:
```js
{ id, type: "dragdrop", modality: "kinesthetic", title,
  instructions: "Sort the fractions into the right cauldron!",
  items: [{ id: "i1", label: "2/4" }, { id: "i2", label: "3/5" }],
  targets: [{ id: "t1", label: "Equal to 1/2", accepts: ["i1"] },
            { id: "t2", label: "Not equal to 1/2", accepts: ["i2"] }] }
```

4. `match` (pairs):
```js
{ id, type: "match", modality: "visual", title,
  instructions: "Match each spell to its power!",
  pairs: [["7 × 8", "56"], ["6 × 9", "54"]] }   // max 6 pairs
```

5. `chant` (rhythm mnemonic, spoken over a beat):
```js
{ id, type: "chant", modality: "audio", title, bpm: 95,
  intro: "Chant along with the beat! Lines repeat twice.",
  lines: ["Six times seven is forty-two", "kitty does a dance, and so do you!"],
  checkQuestion: { question: "So what is 6 × 7?", options: ["36","42","48"], answer: 1 } }
```

6. `story` (narrative pages with embedded questions):
```js
{ id, type: "story", modality: "story", title,
  pages: [
    { text: "Paragraph of story (dragons, cat academy, demigod quests)..." },
    { text: "...", question: { question, options: ["a","b","c"], answer: 0, explain: "..." } }
  ] }
```

7. `reading` (comprehension passage, TTS, slow-down prompts):
```js
{ id, type: "reading", modality: "verbal", title,
  passage: ["paragraph 1", "paragraph 2"],     // 2-4 short paragraphs
  questions: [{ question, options: ["a","b","c"], answer: 0, explain: "...",
                detail: true }] }   // detail:true = easy-to-miss detail question
```

8. `dictation` (speak or type an explanation; auto-checked for keywords + reasoning):
```js
{ id, type: "dictation", modality: "writing", title,
  prompt: "Explain WHY 1/2 is bigger than 1/3. Say your answer out loud or type it.",
  expectedKeywords: ["pieces", "bigger", "fewer"],   // 2-4 stems, lowercase
  minWords: 8,
  modelAnswer: "When you cut something into 2 pieces each piece is bigger than when you cut it into 3 pieces." }
```

9. `write` (short structured writing with live feedback):
```js
{ id, type: "write", modality: "writing", title,
  prompt: "The dragon ate 3/4 of the pizza. Was that fair? Explain with a topic sentence, a because, and an example.",
  structure: ["topic", "because", "example"],   // subset of: topic, because, example, conclusion
  minWords: 15 }
```

Rules:
- Kid language, age 9 reading level, but Grade 7 concepts where marked.
- Theme everything: cats, dragons, magic academies, demigod-style quests, K-pop concerts. Cute, never babyish.
- Every concept needs at least one "audio" chant (her strongest modality) plus 3 other modalities.
- Math word problems: keep numbers friendly, one step at a time.
- No real celebrity names or copyrighted characters. Invented idol groups are fine (e.g. "Stellar Nine").
- IDs must be globally unique. Activity ids: conceptId + "-a1", "-a2", ...
