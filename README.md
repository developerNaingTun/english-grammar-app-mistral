# TenseMaster — English Grammar & Tenses Learning App

A fully responsive, single-page English grammar & tenses learning app built with **vanilla HTML5, CSS3 and JavaScript (ES6+)**. No frameworks, no build step, no dependencies.

## Run it

Open `index.html` directly in a browser, or serve the folder:

```bash
# any static server works
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Features

- **CEFR curriculum (A1 → C2)** — all 12 core tenses plus B2 passive voice and C1/C2 nuances (historic present, future-in-the-past, narrative tense control, stative verbs in continuous forms), grouped and color-coded by level.
- **Level filter** — pill filter: All / A1 / A2 / B1 / B2 / C1-C2.
- **Tense Explorer (study mode)** — cards open a detail modal with:
  - CEFR badge & tense name
  - Affirmative / Negative / Question formulas, color-coded by Subject / Auxiliary / Main Verb
  - Pure SVG timeline visualization (Past / Now / Future, 16 distinct timeline patterns)
  - "When to Use" bullet points, signal-word pills, highlighted example sentences
  - Incorrect-vs-Correct common-mistake callout
  - 2–3 quick practice questions with instant feedback and explanations
- **Compare mode** — any two tenses side by side (CEFR, structure, core meaning, timelines) plus 9 quick-select presets for commonly confused pairs (e.g. *Past Simple vs. Present Perfect*, *Will vs. Going to*), each with a contrasting sentence pair.

## Architecture

| File | Role |
|------|------|
| `index.html` | Static shell: header, tabs, filter bar, view containers, modal |
| `styles.css` | All styling; CSS custom properties, responsive grid, mobile-first breakpoints |
| `data.js` | **Single source of truth** — structured JSON object `TENSES_DATA` (`tenses[]` + `comparisonPresets[]`) |
| `app.js` | Rendering + interactions: filters, cards, modal, SVG timelines, quiz engine, compare table |

### Data schema (excerpt)

```json
{
  "tenses": [
    {
      "id": "present-simple",
      "name": "Present Simple",
      "cefr": "A1",
      "category": "Present",
      "timeFocus": "...",
      "formula": { "affirmative": [["Subject","s"],["V1 (+s/es)","v"]], "negative": "...", "question": "..." },
      "timeline": { "type": "habitual", "note": "..." },
      "usages": ["..."],
      "signalWords": ["always", "every day"],
      "examples": [{ "sentence": "She **works** at a tech company.", "note": "Permanent situation" }],
      "commonMistake": { "wrong": "...", "right": "...", "explanation": "..." },
      "quiz": [{ "question": "...", "options": ["..."], "answer": "...", "explanation": "..." }]
    }
  ],
  "comparisonPresets": [
    { "title": "...", "tenseA": "past-simple", "tenseB": "present-perfect",
      "contrastNote": "...", "pairExample": { "sentenceA": "...", "sentenceB": "..." } }
  ]
}
```

**Extending the app:** add a new object to `tenses[]` in `data.js` — it appears automatically in cards, filters and compare dropdowns. Formula tokens use the key `s` (Subject), `a` (Auxiliary), `v` (Main Verb), `x` (Other). `**bold**` inside sentences renders as highlighted verb phrases. New timeline `type` values need a matching `case` in `tlShapes()` in `app.js`.
