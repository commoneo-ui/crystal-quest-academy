# Crystal Quest Academy 🐱✨

An adaptive learning web app built for one specific learner: a 9-year-old with dyslexia, dysgraphia, dyscalculia, autism, and ADHD, working from a Grade 5 level toward the Alberta Grade 7 curriculum in one year.

## What's inside

- **24 units, 79 concepts, 345 activities** across math, reading/writing, science, social studies, health, PE, and arts
- Math runs from Grade 5 bridge units (multiplication facts, fractions, decimals) up through the Alberta Grade 7 strands (integers, ratios/percent, algebra, geometry, statistics, probability)
- Literacy runs from morphology and spelling patterns up to Grade 7 paragraph writing and explaining-your-reasoning
- Other subjects map to Alberta Grade 7: Science 7's five units, Social Studies 7 (Canada before/after Confederation), Health & Life Skills, PE, Arts

## How the learning science shows up

| Need | What the app does |
|---|---|
| Dyslexia | OpenDyslexic font, text-to-speech everywhere with speed control, morphology-first word study, short passages, spaced repetition through the remix system |
| Dyscalculia | Visual/emoji models, number lines, friendly numbers, one step at a time, rhythm-based math facts |
| ADHD | 5-10 minute chunks with movement breaks, immediate feedback, visible progress bars, novelty via 9 activity formats |
| Autism | Predictable activity structure, animation toggle, calm palette option, clear literal language, consistent layout |
| Auditory strength | Every concept includes a rhythm chant over a generated beat — her strongest channel is always available |

## The adaptive loop

Every attempt is logged (concept, format, modality, correct, time). When she misses something, the app **remixes the same concept into 3 other formats**, ordered by her personal success rate per modality. Short answers in writing/dictation get scaffolding prompts ("You got the WHAT. Now explain the HOW — try using the word *because*"). Mastery = 3+ correct across 2+ modalities with the last 2 correct.

## Rewards

Points per activity → stickers every 50 points → shop items (hats, accessories, colours). Big milestone items (worlds/backgrounds, rare gear) unlock only by mastering concepts or whole units — the parent picks which basis in Settings. The companion (cat, dragon, fox, or magical pony) evolves through 4 stages as concepts are mastered.

## Parent dashboard

Tap "Grown-ups" on the home screen (PIN-protected). Shows progress by subject, time on task, struggle areas, which learning formats work best for her, all writing/spoken samples with quality flags, settings (linear vs open progression, milestone basis, animations, TTS speed, chunk length), and JSON/print export.

## Privacy

All data lives in the browser's localStorage on the device. No accounts, no server, no analytics, no ads, no notifications. COPPA-friendly by design because nothing is collected.

## Running locally

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production build into dist/
```

## Deploying

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the step-by-step GitHub + Netlify guide.

## Editing content

All learning content lives in `src/content/*.js` as plain JavaScript data — see `src/content/SCHEMA.md`. Adding a unit, concept, or activity requires no code changes; the engine picks it up automatically.
