/* ============================================================
   English Grammar & Tenses — App Logic (vanilla ES6+)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- State ---------- */
  const state = {
    view: "study",           // study | compare
    filter: "all",           // all | A1 | A2 | B1 | B2 | C1C2
    compareA: "past-simple",
    compareB: "present-perfect",
    presetTitle: "Past Simple vs. Present Perfect"
  };

  const TENSES = TENSES_DATA.tenses;
  const PRESETS = TENSES_DATA.comparisonPresets;
  const byId = {};
  TENSES.forEach((t) => (byId[t.id] = t));

  const FILTERS = [
    { key: "all", label: "All Tenses" },
    { key: "A1", label: "A1" },
    { key: "A2", label: "A2" },
    { key: "B1", label: "B1" },
    { key: "B2", label: "B2" },
    { key: "C1C2", label: "C1/C2" }
  ];

  const CEFR_ORDER = { A1: 1, A2: 2, B1: 3, B2: 4, "C1/C2": 5 };
  const CEFR_DESC = {
    A1: "Beginner",
    A2: "Elementary",
    B1: "Intermediate",
    B2: "Upper-Intermediate",
    "C1/C2": "Advanced / Proficiency"
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Turn **verb** markers into highlighted <mark> and *word* into italics */
  function fmt(str) {
    let s = esc(str);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<mark>$1</mark>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  /* ---------- Formula rendering (color-coded tokens) ---------- */
  function formulaRow(tokens) {
    return tokens
      .map(([text, key]) => `<span class="tok tok-${esc(key)}">${esc(text)}</span>`)
      .join('<span class="tok-plus">+</span>');
  }

  function formulaBlock(t) {
    const rows = [
      ["Affirmative", t.formula.affirmative],
      ["Negative", t.formula.negative],
      ["Question", t.formula.question]
    ];
    return `
      <div class="formula-card">
        <div class="formula-legend">
          <span class="tok tok-s">Subject</span>
          <span class="tok tok-a">Auxiliary</span>
          <span class="tok tok-v">Main Verb</span>
          <span class="tok tok-x">Other</span>
        </div>
        ${rows
          .map(
            ([label, tokens]) => `
          <div class="formula-row">
            <span class="formula-label">${label}</span>
            <span class="formula-tokens">${formulaRow(tokens)}</span>
          </div>`
          )
          .join("")}
      </div>`;
  }

  /* ---------- Timeline rendering (pure SVG) ---------- */
  const W = 320, H = 84, AXIS_Y = 46, NOW_X = 160;

  function timelineSVG(type) {
    const shapes = tlShapes(type);
    return `
    <svg class="tl-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Timeline for this tense">
      <line x1="16" y1="${AXIS_Y}" x2="${W - 16}" y2="${AXIS_Y}" class="tl-axis"/>
      <polygon points="${W - 16},${AXIS_Y - 4} ${W - 8},${AXIS_Y} ${W - 16},${AXIS_Y + 4}" class="tl-arrowhead"/>
      <line x1="${NOW_X}" y1="${AXIS_Y - 14}" x2="${NOW_X}" y2="${AXIS_Y + 14}" class="tl-now"/>
      <text x="26" y="${AXIS_Y + 26}" class="tl-label">PAST</text>
      <text x="${NOW_X}" y="${AXIS_Y + 26}" class="tl-label tl-label-now">NOW</text>
      <text x="${W - 26}" y="${AXIS_Y + 26}" class="tl-label" text-anchor="end">FUTURE</text>
      ${shapes}
    </svg>`;
  }

  function tlShapes(type) {
    const y = AXIS_Y;
    const dot = (x, cls, r) =>
      `<circle cx="${x}" cy="${y}" r="${r || 5}" class="tl-dot ${cls || ""}"/>`;
    const bar = (x1, x2, cls) =>
      `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="tl-bar ${cls || ""}"/>`;
    const head = (x, cls) =>
      `<polygon points="${x - 6},${y - 5} ${x},${y} ${x - 6},${y + 5}" class="tl-dot ${cls || ""}"/>`;
    const ring = (x, cls) =>
      `<circle cx="${x}" cy="${y}" r="7" class="tl-ring ${cls || ""}"/>`;
    const cross = (x) =>
      `<g class="tl-cross"><line x1="${x - 4}" y1="${y - 4}" x2="${x + 4}" y2="${y + 4}"/>
        <line x1="${x - 4}" y1="${y + 4}" x2="${x + 4}" y2="${y - 4}"/></g>`;

    switch (type) {
      case "habitual":
        return [dot(50), dot(90), dot(130), ring(160, "tl-accent"), dot(200), dot(245)].join("");
      case "ongoing":
        return `${bar(105, 215, "tl-accent tl-soft")}${dot(105, "tl-accent")}${ring(160, "tl-accent")}${head(215, "tl-accent")}`;
      case "finished-past":
        return `${bar(50, 110)}${dot(110)}${cross(160)}`;
      case "point-future":
        return `${bar(160, 220, "tl-accent tl-soft")}${dot(220, "tl-accent")}${head(236, "tl-accent")}${ring(160)}`;
      case "past-interrupt":
        return `${bar(50, 125, "tl-soft")}${cross(125)}${dot(125, "tl-accent")}${ring(160)}`;
      case "past-to-present":
        return `${bar(50, 160, "tl-accent")}${dot(50)}${head(160, "tl-accent")}${ring(160, "tl-accent")}`;
      case "duration-to-now":
        return `${bar(50, 160, "tl-accent tl-soft")}${dot(50, "tl-accent")}${head(160, "tl-accent")}${ring(160, "tl-accent")}`;
      case "before-past":
        return `${dot(60, "tl-accent")}${ring(115)}${ring(160)}${bar(60, 115, "tl-soft")}`;
      case "duration-before-past":
        return `${bar(35, 115, "tl-soft")}${dot(35)}${head(115)}${ring(115)}${ring(160)}`;
      case "future-duration":
        return `${ring(160)}${bar(185, 245, "tl-accent tl-soft")}${dot(185, "tl-accent")}${head(261, "tl-accent")}${ring(245)}`;
      case "done-by-future":
        return `${ring(160)}${bar(160, 225, "tl-soft")}${dot(225, "tl-accent")}${ring(225)}`;
      case "duration-to-future":
        return `${dot(45, "tl-accent")}${bar(45, 225, "tl-accent tl-soft")}${head(241, "tl-accent")}${ring(225)}`;
      case "narrative":
        return `${dot(60)}${dot(100)}${dot(140)}${ring(160)}${dot(200)}${dot(240)}`;
      case "narrative-layers":
        return `${dot(45, "tl-accent")}${bar(45, 100, "tl-soft")}${dot(100)}${ring(130)}${bar(130, 155, "tl-soft")}${ring(160)}${dot(195)}`;
      case "future-from-past":
        return `${dot(65, "tl-accent")}${bar(65, 215, "tl-accent tl-soft")}${head(231, "tl-accent")}${ring(160)}${dot(215)}`;
      case "state-vs-event":
        return `${bar(40, 270, "tl-soft")}${dot(40)}${dot(270)}${dot(160, "tl-accent")}${ring(160, "tl-accent")}`;
      default:
        return dot(160, "tl-accent");
    }
  }

  /* ---------- Study view ---------- */
  function filteredTenses() {
    if (state.filter === "all") return TENSES.slice();
    return TENSES.filter((t) => {
      if (state.filter === "C1C2") return t.cefr === "C1/C2";
      return t.cefr === state.filter;
    });
  }

  function renderFilters() {
    const el = $("#cefr-filters");
    el.innerHTML = FILTERS.map(
      (f) => `
      <button class="pill ${state.filter === f.key ? "pill-active" : ""}" data-filter="${f.key}">
        ${esc(f.label)}
      </button>`
    ).join("");
  }

  function renderCards() {
    const grid = $("#cards-grid");
    const list = filteredTenses()
      .sort((a, b) => CEFR_ORDER[a.cefr] - CEFR_ORDER[b.cefr]);

    if (!list.length) {
      grid.innerHTML = `<p class="empty">No tenses for this level yet.</p>`;
      return;
    }

    /* Group by CEFR level for pedagogical flow */
    const groups = {};
    list.forEach((t) => (groups[t.cefr] = groups[t.cefr] || []).push(t));
    const levels = Object.keys(groups).sort((a, b) => CEFR_ORDER[a] - CEFR_ORDER[b]);

    grid.innerHTML = levels
      .map((lvl) => {
        const tenses = groups[lvl];
        return `
        <section class="level-group">
          <h2 class="level-heading">
            <span class="badge badge-${lvl.replace("/", "")}">${esc(lvl)}</span>
            <span>${esc(CEFR_DESC[lvl] || "")}</span>
            <span class="level-count">${tenses.length} ${tenses.length === 1 ? "item" : "items"}</span>
          </h2>
          <div class="cards-row">
            ${tenses.map(cardHTML).join("")}
          </div>
        </section>`;
      })
      .join("");

    $$(".tense-card", grid).forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card.dataset.id);
        }
      });
    });
  }

  function cardHTML(t) {
    return `
    <article class="tense-card" data-id="${t.id}" tabindex="0" role="button"
      aria-label="Open details for ${esc(t.name)}">
      <div class="card-top">
        <span class="badge badge-${t.cefr.replace("/", "")}">${esc(t.cefr)}</span>
        <span class="card-cat">${esc(t.category)}</span>
      </div>
      <h3 class="card-title">${esc(t.name)}</h3>
      <p class="card-focus">${esc(t.timeFocus)}</p>
      <div class="card-tl">${timelineSVG(t.timeline.type)}</div>
      <div class="card-bottom">
        <div class="signal-mini">
          ${t.signalWords.slice(0, 3).map((w) => `<span class="tag">${esc(w)}</span>`).join("")}
          ${t.signalWords.length > 3 ? `<span class="tag tag-more">+${t.signalWords.length - 3}</span>` : ""}
        </div>
        <span class="card-open">Details →</span>
      </div>
    </article>`;
  }

  /* ---------- Modal (detail view) ---------- */
  function openModal(id) {
    const t = byId[id];
    if (!t) return;
    const modal = $("#modal");
    $("#modal-body").innerHTML = `
      <header class="modal-head">
        <div>
          <span class="badge badge-${t.cefr.replace("/", "")}">${esc(t.cefr)} · ${esc(CEFR_DESC[t.cefr] || "")}</span>
          <h2>${esc(t.name)}</h2>
          <p class="modal-focus">${esc(t.timeFocus)}</p>
        </div>
        <button class="icon-btn" id="modal-close" aria-label="Close">✕</button>
      </header>

      <section class="modal-section">
        <h3>⏱ Timeline</h3>
        ${timelineSVG(t.timeline.type)}
        <p class="tl-note">${esc(t.timeline.note)}</p>
      </section>

      <section class="modal-section">
        <h3>🧩 Structure / Formula</h3>
        ${formulaBlock(t)}
      </section>

      <section class="modal-section">
        <h3>📌 When to Use</h3>
        <ul class="usage-list">
          ${t.usages.map((u) => `<li>${esc(u)}</li>`).join("")}
        </ul>
      </section>

      <section class="modal-section">
        <h3>🔍 Signal Words</h3>
        <div class="tags-wrap">
          ${t.signalWords.map((w) => `<span class="tag">${esc(w)}</span>`).join("")}
        </div>
      </section>

      <section class="modal-section">
        <h3>✍️ Example Sentences</h3>
        <ul class="example-list">
          ${t.examples
            .map(
              (ex) => `
            <li>
              <p class="example-sentence">${fmt(ex.sentence)}</p>
              ${ex.note ? `<p class="example-note">${esc(ex.note)}</p>` : ""}
            </li>`
            )
            .join("")}
        </ul>
      </section>

      <section class="modal-section mistake-box">
        <h3>⚠️ Common Mistake</h3>
        <p class="wrong-line"><span class="wm-label wrong">✗ Incorrect</span> ${fmt(t.commonMistake.wrong)}</p>
        <p class="right-line"><span class="wm-label right">✓ Correct</span> ${fmt(t.commonMistake.right)}</p>
        <p class="mistake-explain">${esc(t.commonMistake.explanation)}</p>
      </section>

      <section class="modal-section">
        <h3>🎯 Quick Practice</h3>
        <div class="quiz-wrap">${t.quiz.map((q, i) => quizHTML(q, i, id)).join("")}</div>
      </section>
    `;

    modal.classList.add("open");
    document.body.classList.add("no-scroll");
    $("#modal-close").addEventListener("click", closeModal);
    bindQuiz(id);
  }

  function closeModal() {
    $("#modal").classList.remove("open");
    document.body.classList.remove("no-scroll");
  }

  /* ---------- Quiz ---------- */
  function quizHTML(q, i, tenseId) {
    const letter = String.fromCharCode(65 + i);
    return `
    <div class="quiz-item" data-q="${i}">
      <p class="quiz-question"><span class="quiz-num">${letter}</span> ${esc(q.question)}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt) =>
              `<button class="quiz-opt" data-value="${esc(opt)}">${esc(opt)}</button>`
          )
          .join("")}
      </div>
      <div class="quiz-feedback" hidden></div>
    </div>`;
  }

  function bindQuiz(tenseId) {
    const t = byId[tenseId];
    $$("#modal-body .quiz-item").forEach((item) => {
      const qIndex = Number(item.dataset.q);
      const q = t.quiz[qIndex];
      $$(".quiz-opt", item).forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = btn.dataset.value;
          const fb = $(".quiz-feedback", item);
          const correct = picked === q.answer;
          $$(".quiz-opt", item).forEach((b) => {
            b.disabled = true;
            if (b.dataset.value === q.answer) b.classList.add("opt-correct");
          });
          if (!correct) btn.classList.add("opt-wrong");
          fb.hidden = false;
          fb.className = "quiz-feedback " + (correct ? "fb-ok" : "fb-no");
          fb.innerHTML = `<strong>${correct ? "✓ Correct!" : "✗ Not quite."}</strong> ${esc(q.explanation)}`;
        });
      });
    });
  }

  /* ---------- Compare view ---------- */
  function renderCompareControls() {
    const optionsFor = (sel) =>
      TENSES.map(
        (t) =>
          `<option value="${t.id}" ${t.id === sel ? "selected" : ""}>${esc(t.name)} (${esc(t.cefr)})</option>`
      ).join("");

    $("#compare-select-a").innerHTML = optionsFor(state.compareA);
    $("#compare-select-b").innerHTML = optionsFor(state.compareB);

    $("#preset-chips").innerHTML = PRESETS.map(
      (p) =>
        `<button class="pill ${p.title === state.presetTitle ? "pill-active" : ""}" data-preset="${esc(p.title)}">
          ${esc(p.title)}
        </button>`
    ).join("");

    $$("#preset-chips .pill").forEach((chip) => {
      chip.addEventListener("click", () => {
        const p = PRESETS.find((x) => x.title === chip.dataset.preset);
        if (!p) return;
        state.compareA = p.tenseA;
        state.compareB = p.tenseB;
        state.presetTitle = p.title;
        renderCompareControls();
        renderCompareTable();
      });
    });

    $("#compare-select-a").addEventListener("change", (e) => {
      state.compareA = e.target.value;
      state.presetTitle = "";
      renderCompareControls();
      renderCompareTable();
    });
    $("#compare-select-b").addEventListener("change", (e) => {
      state.compareB = e.target.value;
      state.presetTitle = "";
      renderCompareControls();
      renderCompareTable();
    });
  }

  function presetFor(aId, bId) {
    return PRESETS.find(
      (p) =>
        (p.tenseA === aId && p.tenseB === bId) ||
        (p.tenseA === bId && p.tenseB === aId)
    );
  }

  function renderCompareTable() {
    const a = byId[state.compareA];
    const b = byId[state.compareB];
    const preset = presetFor(state.compareA, state.compareB);

    /* Pair sentences: use preset if matched, otherwise reuse each tense's first example */
    const pairA = preset ? preset.pairExample.sentenceA : a.examples[0].sentence;
    const pairB = preset ? preset.pairExample.sentenceB : b.examples[0].sentence;
    const contrast = preset
      ? preset.contrastNote
      : `${a.name}: ${a.timeFocus} — whereas — ${b.name}: ${b.timeFocus}`;

    const structureCell = (t) => `
      <div class="cmp-formula">
        <div><span class="formula-label sm">Aff.</span> ${formulaRow(t.formula.affirmative)}</div>
        <div><span class="formula-label sm">Neg.</span> ${formulaRow(t.formula.negative)}</div>
        <div><span class="formula-label sm">Q.</span> ${formulaRow(t.formula.question)}</div>
      </div>`;

    $("#compare-table").innerHTML = `
      <table class="cmp-table">
        <thead>
          <tr>
            <th class="cmp-row-label"></th>
            <th>
              <span class="badge badge-${a.cefr.replace("/", "")}">${esc(a.cefr)}</span>
              <div class="cmp-tense-name">${esc(a.name)}</div>
            </th>
            <th>
              <span class="badge badge-${b.cefr.replace("/", "")}">${esc(b.cefr)}</span>
              <div class="cmp-tense-name">${esc(b.name)}</div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th class="cmp-row-label">CEFR Level</th>
            <td>${esc(CEFR_DESC[a.cefr] || a.cefr)}</td>
            <td>${esc(CEFR_DESC[b.cefr] || b.cefr)}</td>
          </tr>
          <tr>
            <th class="cmp-row-label">Structure / Formula</th>
            <td>${structureCell(a)}</td>
            <td>${structureCell(b)}</td>
          </tr>
          <tr>
            <th class="cmp-row-label">Core Meaning & Time Focus</th>
            <td>${esc(a.timeFocus)}</td>
            <td>${esc(b.timeFocus)}</td>
          </tr>
          <tr>
            <th class="cmp-row-label">Timeline</th>
            <td>${timelineSVG(a.timeline.type)}<p class="tl-note">${esc(a.timeline.note)}</p></td>
            <td>${timelineSVG(b.timeline.type)}<p class="tl-note">${esc(b.timeline.note)}</p></td>
          </tr>
          <tr>
            <th class="cmp-row-label">Key Difference</th>
            <td colspan="2">
              <div class="cmp-contrast">
                <p>${esc(contrast)}</p>
                <div class="cmp-pair">
                  <p class="pair-a"><span class="wm-label wrong">A</span> ${fmt(pairA)}</p>
                  <p class="pair-b"><span class="wm-label right">B</span> ${fmt(pairB)}</p>
                </div>
                ${preset ? `<p class="cmp-preset-note">📌 Preset: ${esc(preset.title)}</p>` : ""}
              </div>
            </td>
          </tr>
        </tbody>
      </table>`;
  }

  /* ---------- View switching ---------- */
  function setView(view) {
    state.view = view;
    $("#tab-study").classList.toggle("tab-active", view === "study");
    $("#tab-compare").classList.toggle("tab-active", view === "compare");
    $("#view-study").hidden = view !== "study";
    $("#view-compare").hidden = view !== "compare";
    if (view === "compare") {
      renderCompareControls();
      renderCompareTable();
    }
  }

  /* ---------- Init ---------- */
  function init() {
    renderFilters();
    renderCards();

    $("#cefr-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.filter = btn.dataset.filter;
      renderFilters();
      renderCards();
    });

    $("#tab-study").addEventListener("click", () => setView("study"));
    $("#tab-compare").addEventListener("click", () => setView("compare"));

    $("#modal").addEventListener("click", (e) => {
      if (e.target === $("#modal")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    setView("study");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
