const lessons = window.CALCULUS_LESSONS;
const channels = window.CALCULUS_CHANNELS;
const formulaDeck = window.CALCULUS_FORMULA_DECK;
const toolkits = window.CALCULATOR_TOOLKITS;
const appView = document.querySelector("#app-view");
const sidebar = document.querySelector("#sidebar");
const mobileScrim = document.querySelector("#mobile-scrim");
const serverIndicator = document.querySelector("#server-indicator");
const chapterList = document.querySelector("#chapter-list");
const chatMessages = document.querySelector("#chat-messages");
const chatInput = document.querySelector("#chat-input");

let learnerId = "";
let learnerName = "";
let profile = { score: 0, solved: [], lessons: [], toolkits: [], physics: {} };
let currentChapter = 1;
let currentChallenge = null;
let challengeList = [];
let serverAvailable = false;
let noteMap = new Map();
let noteDirty = false;
let lastRoute = location.hash.slice(1) || "/";
let focusSeconds = 25 * 60;
let focusDuration = 25 * 60;
let focusDeadline = null;
let focusTimer = null;
let focusPaused = false;
let accountMode = "register";
const clearedToolkitChecks = new Set();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function hrefFor(route) {
  return `#${route}`;
}

function chapterPath(number) {
  return hrefFor(`/chapter/${number}`);
}

function markedLessons() {
  return Array.isArray(profile.lessons) ? profile.lessons : [];
}

function solvedChallenges() {
  return Array.isArray(profile.solved) ? profile.solved : [];
}

function clearedToolkits() {
  return Array.isArray(profile.toolkits) ? profile.toolkits : [];
}

function toolkitRank(xp) {
  const ranks = [
    { name: "Toolbox Rookie", floor: 0, next: 30 },
    { name: "Pattern Scout", floor: 30, next: 70 },
    { name: "Algebra Runner", floor: 70, next: 110 },
    { name: "JEE Navigator", floor: 110, next: 150 },
    { name: "Math Pathfinder", floor: 150, next: 170 },
    { name: "Toolkit Ace", floor: 170, next: 170 }
  ];
  for (let index = ranks.length - 1; index >= 0; index--) {
    if (xp >= ranks[index].floor) return ranks[index];
  }
  return ranks[0];
}

function toolkitProgress() {
  const clears = clearedToolkits().length;
  const xp = clears * 10;
  const rank = toolkitRank(xp);
  const complete = rank.name === "Toolkit Ace";
  const progress = complete ? 100 : Math.min(100, (xp - rank.floor) / (rank.next - rank.floor) * 100);
  return `<section class="toolkit-progress" aria-label="Math toolkit campaign progress">
    <div class="toolkit-progress-top"><span><span class="toolkit-progress-kicker">TOOLKIT RANK</span><strong>${rank.name}</strong></span><span class="toolkit-xp">${xp} / 170 XP</span></div>
    <div class="progress-bar" role="progressbar" aria-label="${clears} of ${toolkits.length} toolkit trials cleared" aria-valuemin="0" aria-valuemax="${toolkits.length}" aria-valuenow="${clears}"><div class="progress-fill" style="width:${Math.round(clears / toolkits.length * 100)}%"></div></div>
    <p>${clears} of ${toolkits.length} tool trials cleared · +10 toolkit XP each · separate from the calculus leaderboard</p>
  </section>`;
}

function rankForScore(score = 0) {
  const ranks = [
    { name: "Number Scout", floor: 0, next: 50 },
    { name: "Limit Breaker", floor: 50, next: 125 },
    { name: "Slope Tactician", floor: 125, next: 225 },
    { name: "Integral Runner", floor: 225, next: 350 },
    { name: "Curve Architect", floor: 350, next: 500 },
    { name: "JEE Trailblazer", floor: 500, next: 600 },
    { name: "Calculus Champion", floor: 600, next: 600 }
  ];
  let current = ranks[0];
  for (const rank of ranks) {
    if (score < rank.floor) break;
    current = rank;
  }
  return current;
}

function rankProgress(score = 0, compact = false) {
  const rank = rankForScore(score);
  const completed = rank.name === "Calculus Champion";
  const width = completed ? 100 : Math.max(0, Math.min(100, (score - rank.floor) / (rank.next - rank.floor) * 100));
  const remaining = Math.max(0, rank.next - score);
  return `<div class="rank-progress ${compact ? "compact" : ""}">
    <div class="rank-progress-copy"><span class="rank-emblem" aria-hidden="true">∫</span><span><span class="rank-label">${completed ? "CAMPAIGN CLEAR" : "CURRENT RANK"}</span><strong>${rank.name}</strong></span><span class="rank-xp">${score} XP</span></div>
    <div class="progress-bar" role="progressbar" aria-label="${completed ? "Campaign complete" : `${remaining} XP until ${rankForScore(rank.next).name}`}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(width)}"><div class="progress-fill" style="width:${width}%"></div></div>
    <div class="rank-next">${completed ? "All six rank gates cleared. Take on the stages again for practice." : `${remaining} XP to ${rankForScore(rank.next).name}`}</div>
  </div>`;
}

function firstIncompleteChapter() {
  const complete = new Set(markedLessons());
  const next = lessons.findIndex((_, index) => !complete.has(index + 1));
  return next === -1 ? 1 : next + 1;
}

function updateIdentityMark() {
  const button = document.querySelector("#avatar-button");
  button.textContent = learnerName ? learnerName[0].toUpperCase() : "?";
  button.setAttribute("aria-label", learnerId
    ? `Account for ${learnerName} · open account settings`
    : "Sign in or create a learner account");
}

function updateTutorMode(aiAvailable) {
  const privacy = document.querySelector(".tutor-privacy");
  if (privacy) privacy.textContent = aiAvailable
    ? "AI TUTOR · KEY STAYS ON SERVER"
    : "GUIDED MODE · ADD A KEY FOR AI CHAT";
}

async function requestJson(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers: { "content-type": "application/json", ...options.headers }
    });
  } catch {
    throw new Error("The course server is not responding. Start it with npm start and try again.");
  }
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`The server returned an unreadable response (${response.status}).`);
  }
  if (!response.ok) throw new Error(payload.error || `The request failed (${response.status}).`);
  return payload;
}

function markServerStatus(isOnline, label) {
  serverAvailable = isOnline;
  serverIndicator.classList.toggle("online", isOnline);
  serverIndicator.classList.toggle("offline", !isOnline && label !== "Connecting");
  serverIndicator.lastChild.textContent = ` ${label}`;
  if (!isOnline) {
    const note = document.querySelector("#server-warning");
    if (note) note.hidden = false;
  }
}

async function loadProfile() {
  const result = await requestJson("/api/session");
  const user = result.user;
  if (user) {
    learnerId = user.id;
    learnerName = user.name;
    profile = user;
  } else {
    learnerId = "";
    learnerName = "";
    profile = { score: 0, solved: [], lessons: [], toolkits: [], physics: {} };
  }
  updateIdentityMark();
}

function renderChapterNavigation(activeChapter = 0) {
  const specialLinks = [
    ["CALCULUS ARCADE", "/arcade"],
    ["JEE MATH TOOLKIT", "/toolkit"],
    ["PHYSICS LAB", "/physics"],
    ["TRIGONOMETRY PLATFORM", "/trigonometry-platform"],
    ["STUDY SHELF", "/study-shelf"],
    ["PRACTICE", "/practice"],
    ["FLASHCARD REVIEW", "/flashcards"],
    ["FOCUS ROOM", "/focus"],
    ["LEADERBOARD", "/leaderboard"],
    ["FORMULA NOTES", "/notes"],
    ["VIDEO LIBRARY", "/resources"]
  ];
  const units = ["THE STARTING POINT", "THE SMALL-CHANGE TOOLKIT", "MEET THE DERIVATIVE", "PUTTING DERIVATIVES TO WORK", "MEET THE INTEGRAL", "INTEGRATION TOOLKIT", "CALCULUS IN ACTION", "LOOKING FURTHER"];
  let previousUnit = "";
  const items = lessons.map((lesson, index) => {
    const number = index + 1;
    const unit = number <= 2 ? units[0]
      : number <= 4 ? units[1]
      : number <= 8 ? units[2]
      : number <= 10 ? units[3]
      : number <= 13 ? units[4]
      : number <= 17 ? units[5]
      : number === 18 ? units[6]
      : units[7];
    let divider = "";
    if (unit !== previousUnit) {
      divider = `<div class="chapter-divider" aria-hidden="true"></div><div class="sidebar-label">${unit}</div>`;
      previousUnit = unit;
    }
    const done = markedLessons().includes(number);
    return `${divider}<a class="chapter-link ${activeChapter === number ? "active" : ""}" href="${chapterPath(number)}">
      <span class="chapter-number">${String(number).padStart(2, "0")}</span>
      <span>${escapeHtml(lesson.title)}</span><span class="chapter-check">${done ? "✓" : ""}</span></a>`;
  }).join("");
  chapterList.innerHTML = `${items}<div class="special-nav"><div class="special-nav-label">PRACTICE & REFERENCE</div>${specialLinks.map(([label, route]) => `
    <a class="chapter-link ${location.hash.slice(1).split("?")[0].split("/").slice(0, 2).join("/") === route ? "active" : ""}" href="${hrefFor(route)}"><span class="chapter-number">↗</span><span>${label}</span><span></span></a>`).join("")}</div>`;
}

function updateTopbar(title) {
  const crumb = document.querySelector("#topbar-crumb");
  crumb.innerHTML = `CALCulator <span>/</span> ${escapeHtml(title).toUpperCase()}`;
  updateIdentityMark();
}

function updateTutorContext(chapter) {
  const context = document.querySelector("#tutor-context");
  context.innerHTML = `<span class="tutor-note-index">CHAPTER ${String(chapter.number).padStart(2, "0")} · A QUESTION TO CHEW ON</span>
    <p>${escapeHtml(chapter.question)}</p>
    <button class="suggested-question" data-question="${escapeHtml(chapter.question)}">Talk this through <span>→</span></button>`;
}

function renderHome() {
  const done = markedLessons();
  const percentage = Math.round(done.length / lessons.length * 100);
  const nextNumber = firstIncompleteChapter();
  const next = lessons[nextNumber - 1];
  const progressMessage = done.length
    ? `${done.length} of 20 lessons marked as read on your server. Your next step is ready whenever you are.`
    : "Twenty short chapters, from your very first graph to the calculus in JEE Advanced. Start anywhere; build the foundations together.";
  return `<section class="home-hero view-reveal">
      <div class="hero-content">
        <div class="hero-kicker"><span>CALCulator</span> · THE CALCULUS CAMPAIGN</div>
          <h1>Make the<br>curve your<br><em>playground.</em></h1>
          <p class="home-hero-copy">Build the idea from first principles, test it in a live graph, then take the JEE-stage challenge. No formula without the story behind it.</p>
        <div class="hero-actions">
            <a class="primary-action" href="${chapterPath(nextNumber)}">${done.length ? "Continue your campaign" : "Enter stage one"} <span>→</span></a>
            <a class="quiet-action" href="${hrefFor("/arcade")}">Open the calculus arcade <span>↗</span></a>
        </div>
        ${learnerId ? "" : `<div class="account-reminder"><p>Explore the campaign for free. A learner account is only needed to save XP and clear stages.</p><a class="quiet-action" href="${hrefFor("/account")}">Create a learner account ↗</a></div>`}
      </div><span class="hero-index">CAMPAIGN 01 &nbsp; / &nbsp; 20 STAGES</span>
    </section>
    ${rankProgress(profile.score || 0)}
    <section class="toolkit-home-promo view-reveal">
      <div><span class="section-label">BEFORE THE CALCULUS BOSS FIGHTS</span><h2>Fill your JEE math <em>toolbox.</em></h2><p>Trigonometry, vectors, binomial patterns, logarithms, coordinate geometry, and 12 more foundations. Tinker first; clear a quick check when it clicks.</p></div>
      <a class="primary-action" href="${hrefFor("/toolkit")}">Enter the math toolkit <span aria-hidden="true">↗</span></a>
    </section>
    <div class="home-stats view-reveal">
      <div class="stat-block"><div class="stat-number">${String(done.length).padStart(2, "0")} / 20</div><div class="stat-description">STAGES READ</div></div>
      <div class="stat-block"><div class="stat-number">${profile.score || 0}</div><div class="stat-description">SERVER-SAVED XP</div></div>
      <div class="stat-block"><div class="stat-number">${solvedChallenges().length}</div><div class="stat-description">CHALLENGES CLEARED</div></div>
    </div>
    <section class="view-reveal">
      <div class="section-head"><div><span class="section-label">YOUR NEXT LEVEL</span><h2>${done.length ? "Your next lesson" : "Start with what a graph can tell us"}</h2></div><span class="mastery-tag">${percentage}% CLEARED</span></div>
      <a class="continue-card" href="${chapterPath(nextNumber)}">
        <span class="continue-number">${String(nextNumber).padStart(2, "0")}</span>
        <span><span class="continue-title">${escapeHtml(next.title)}</span><span class="continue-description">${escapeHtml(progressMessage)}</span></span>
        <span class="continue-arrow">→</span>
      </a>
      <div class="progress-bar wide" aria-label="${percentage}% of chapters read"><div class="progress-fill" style="width:${percentage}%"></div></div>
    </section>
    <section class="learning-trail view-reveal">
      <div class="section-head"><div><span class="section-label">THE CAMPAIGN MAP</span><h2>Twenty stages. One connected skill tree.</h2></div><a href="${hrefFor("/arcade")}">Select a stage →</a></div>
      <div class="mini-chapter-grid">${lessons.map((lesson, index) => `<a class="mini-chapter ${done.includes(index + 1) ? "is-done" : ""}" href="${chapterPath(index + 1)}">
        <span class="mini-number">${String(index + 1).padStart(2, "0")}<span>${done.includes(index + 1) ? "READ ✓" : ""}</span></span><span class="mini-title">${escapeHtml(lesson.title)}</span></a>`).join("")}</div>
    </section>
    <div class="mastery-strip view-reveal"><div><strong>Every solved stage earns server-backed XP.</strong><p>Clear the JEE challenge, move up a rank, and compare your campaign score with other learners on the shared board.</p></div><a class="action-button" href="${hrefFor("/arcade")}">Choose a challenge ↗</a></div>
    ${learnerId ? "" : `<div class="account-reminder view-reveal"><p>The whole course is open. Create a free learner account only when you'd like to save lessons, private notes, and flashcard reviews across devices.</p><a class="quiet-action" href="${hrefFor("/account")}">Set up my notebook ↗</a></div>`}`;
}

function simulationForChapter(number) {
  if (number === 5) {
    return `<section class="simulation-card view-reveal" aria-labelledby="tangent-title">
      <div class="simulation-heading"><div><span class="simulation-label">MOVE THE DOT</span><h2 id="tangent-title">The tangent, before and after</h2><p>Drag the slider. The orange line follows the curve's instantaneous slope.</p></div><span class="simulation-label">f(x) = x² / 5</span></div>
      <div class="graph-wrap"><svg id="tangent-graph" viewBox="0 0 600 220" role="img" aria-label="The curve y equals x squared over five and its moving tangent line"></svg></div>
      <div class="simulation-controls"><label for="tangent-slider">Position x<input id="tangent-slider" type="range" min="-4" max="4" value="2" step="0.1"></label><output id="tangent-output" for="tangent-slider">x = 2.0</output></div>
      <div class="simulation-reading" id="tangent-reading"></div>
      <p class="simulation-caption">Slide through zero: the tangent goes flat, then its slope changes sign. A derivative lets us describe all those slopes with one rule.</p>
    </section>`;
  }
  if (number === 12) {
    return `<section class="simulation-card view-reveal" aria-labelledby="integral-title">
      <div class="simulation-heading"><div><span class="simulation-label">PICK THE NUMBER OF SLICES</span><h2 id="integral-title">Let rectangles fill the curve</h2><p>More, thinner strips give a better estimate of the area underneath.</p></div><span class="simulation-label">f(x) = x² / 4</span></div>
      <div class="graph-wrap"><svg id="integral-graph" viewBox="0 0 600 220" role="img" aria-label="Left endpoint rectangles under the curve x squared over four"></svg></div>
      <div class="simulation-controls"><label for="integral-slider">Rectangle count<input id="integral-slider" type="range" min="2" max="40" value="8" step="1"></label><output id="integral-output" for="integral-slider">8 rectangles</output></div>
      <div class="simulation-reading" id="integral-reading"></div>
      <p class="simulation-caption">Here the exact area from 0 to 4 is 16/3. Watch the left-rectangle estimate approach it.</p>
    </section>`;
  }
  return "";
}

function renderFormulaDeck(number) {
  const chapter = formulaDeck[number - 1];
  return `<section class="formula-deck view-reveal" aria-labelledby="formula-deck-title">
    <div class="section-head"><div><span class="section-label">FORMULA LOADOUT · STAGE ${String(number).padStart(2, "0")}</span><h2 id="formula-deck-title">Rules worth carrying into the exam</h2></div><span class="mastery-tag">JEE SYLLABUS</span></div>
    <p class="formula-syllabus">${escapeHtml(chapter.syllabus)}</p>
    <div class="formula-list">${chapter.formulas.map(([name, expression, cue]) => `<details class="formula-rule">
      <summary><span class="formula-rule-name">${escapeHtml(name)}</span><span class="math-expression">${escapeHtml(expression)}</span><span class="formula-toggle" aria-hidden="true">+</span></summary>
      <p>${escapeHtml(cue)}</p>
    </details>`).join("")}</div>
  </section>
  <section class="worked-run view-reveal" aria-labelledby="worked-run-title">
    <div class="worked-run-heading"><span class="card-eyebrow">WORKED RUN · NO SKIPPED STEPS</span><h2 id="worked-run-title">Watch one problem unfold</h2><p>Follow the line of working, then try the stage challenge without looking back.</p></div>
    <ol class="worked-steps">${chapter.worked.map((step, index) => `<li><span class="worked-step-number">${String(index + 1).padStart(2, "0")}</span><span class="math-expression">${escapeHtml(step)}</span></li>`).join("")}</ol>
  </section>`;
}

function renderChapter(number) {
  const chapter = lessons[number - 1];
  const syllabus = formulaDeck[number - 1].syllabus;
  const done = markedLessons().includes(number);
  const prev = number > 1 ? `<a class="quiet-action" href="${chapterPath(number - 1)}">← ${escapeHtml(lessons[number - 2].title)}</a>` : "<span></span>";
  const next = number < lessons.length ? `<a class="action-button" href="${chapterPath(number + 1)}">Next idea →</a>` : `<a class="action-button" href="${hrefFor("/practice")}">Try JEE puzzles →</a>`;
  const prerequisites = chapter.prerequisite.split(" · ").map(name => {
    const match = name.match(/^Chapter (\d+)/);
    if (!match) return escapeHtml(name);
    const prereqNumber = Number(match[1]);
    return `<a class="prerequisite-link" href="${chapterPath(prereqNumber)}">${escapeHtml(name)} ↗</a>`;
  }).join("");
  const search = encodeURIComponent(`${chapter.videoSearch} ${chapter.videos[0]}`);
  updateTutorContext({ ...chapter, number, question: chapter.coachingQuestion });
  return `<div class="chapter-hero view-reveal">
      <div><span class="page-eyebrow">CALCulator CAMPAIGN · STAGE ${String(number).padStart(2, "0")}</span>
        <h1>${escapeHtml(chapter.title)}</h1><p>${escapeHtml(chapter.subtitle)}</p>
      </div><span class="chapter-stamp">${String(number).padStart(2, "0")} / 20 · ${escapeHtml(chapter.unit)}</span>
    </div>
    <div class="rank-summary-wrap" id="rank-summary">${rankProgress(profile.score || 0, true)}</div>
    <div class="lesson-complete view-reveal" id="lesson-complete-banner" ${done ? "" : "hidden"}>
      <p><strong>Lesson logged on your server.</strong> Nice work showing up; your progress follows your learner ID.</p>
      <span class="mastery-tag">+5 XP</span>
    </div>
    <div class="chapter-columns view-reveal">
      <div>
        <article class="lesson-card"><span class="card-eyebrow">START WITH THE PICTURE</span><h2>What are we really talking about?</h2><p>${escapeHtml(chapter.plain)}</p>
          <div class="example-box"><strong>WHY IT MATTERS</strong><p>${escapeHtml(chapter.why)}</p></div>
        </article>
        <article class="lesson-card"><span class="card-eyebrow">DERIVE IT, DON'T MEMORISE IT</span><h2>Where the rule comes from</h2><p class="derivation">${escapeHtml(chapter.derivation)}</p></article>
        <article class="lesson-card"><span class="card-eyebrow">ONE SMALL EXAMPLE</span><h2>Let's try it together</h2><p>${escapeHtml(chapter.example)}</p><span class="equation math-expression">${escapeHtml(chapter.formula)}</span></article>
      </div>
      <div class="side-stack">
        <article class="try-card"><span class="card-eyebrow">A GENTLE CHECK-IN</span><h2>Your turn to think</h2><p>${escapeHtml(chapter.coachingQuestion)}</p><button class="suggested-question" data-question="${escapeHtml(chapter.coachingQuestion)}">Talk it over with the tutor <span>→</span></button></article>
        <article class="jee-card"><span class="card-eyebrow">JEE MAIN + ADVANCED</span><h2>The exam move</h2><p>${escapeHtml(chapter.jee)}</p><span class="syllabus-tag">${escapeHtml(syllabus)}</span></article>
        <article class="lesson-card"><span class="card-eyebrow">WORDS TO RECOGNISE</span><h2>Today's vocabulary</h2><p>These are the building blocks for this topic and the questions that use it.</p><div class="topic-tags">${chapter.concepts.map(topic => `<span class="topic-tag">${escapeHtml(topic)}</span>`).join("")}</div>
          <div class="example-box"><strong>WHAT HELPS FIRST</strong>${prerequisites}</div>
        </article>
        <article class="lesson-card"><span class="card-eyebrow">WATCH ANOTHER TEACHER</span><h2>See this idea explained</h2><p>One short search, straight into relevant ${escapeHtml(chapter.videos.join(" and "))} explanations.</p><div class="resource-chip-row">${chapter.videos.map(name => `<a class="resource-chip" href="https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} ${chapter.videoSearch}`)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} ↗</a>`).join("")}</div></article>
      </div>
    </div>
    ${simulationForChapter(number)}
    ${renderFormulaDeck(number)}
    <section class="course-progress view-reveal"><div class="progress-label"><span>CAMPAIGN PROGRESS</span><span>${markedLessons().length} / 20 STAGES CLEARED</span></div><div class="progress-bar"><div class="progress-fill" style="width:${Math.round(markedLessons().length / 20 * 100)}%"></div></div></section>
    <div class="stage-mission view-reveal"><div><span class="card-eyebrow">STAGE ${String(number).padStart(2, "0")} · CHECKPOINT</span><h2>Can you solve it without the walkthrough?</h2><p>Read the idea, close the notes, then take the JEE-style challenge. A correct answer earns 25 XP once; revisits are for practice.</p></div><a class="primary-action" href="${hrefFor(`/practice?chapter=${number}`)}">Play this stage · +25 XP →</a></div>
    <div class="lesson-actions view-reveal"><button class="${done ? "quiet-action" : "primary-action"}" id="mark-lesson" data-chapter="${number}">${done ? "Stage logged ✓" : "Log the lesson · +5 XP"}</button><a class="quiet-action" href="${hrefFor("/arcade")}">Campaign map ↗</a></div>
    <div class="chapter-pagination">${prev}${next}</div>`;
}

async function renderArcade() {
  appView.innerHTML = `<div class="loading-state">Laying out the campaign stages…</div>`;
  try {
    const result = await requestJson("/api/challenges");
    challengeList = result.challenges;
    const solved = new Set(solvedChallenges());
    const next = challengeList.find(challenge => !solved.has(challenge.id));
    appView.innerHTML = `<section class="arcade-banner view-reveal"><span class="page-eyebrow">CALCulator · THE FULL CALCULUS CAMPAIGN</span><h1 class="page-title">Pick a <em>stage.</em></h1>
      <p class="page-intro">Twenty connected stages take you from ratios and graphs to JEE calculus. Read the idea, inspect the derivation, and then take each challenge in your own time. Cleared stages stay open for practice.</p>
      <div class="arcade-actions"><a class="primary-action" href="${hrefFor(next ? `/practice?chapter=${next.chapter}` : "/practice")}">${next ? `Continue at stage ${String(next.chapter).padStart(2, "0")}` : "Replay the challenge set"} <span>→</span></a><a class="quiet-action" href="${hrefFor("/leaderboard")}">Shared leaderboard ↗</a></div>
    </section>
    ${rankProgress(profile.score || 0)}
    <section class="arcade-section view-reveal"><div class="section-head"><div><span class="section-label">YOUR SKILL TREE</span><h2>Build a calculus move at a time.</h2></div><span class="mastery-tag">${solved.size} / ${challengeList.length} CLEARED</span></div>
      <div class="arcade-map">${challengeList.map((challenge, index) => {
        const lesson = lessons[challenge.chapter - 1];
        const cleared = solved.has(challenge.id);
        const selected = !next && challenge === challengeList[0] || next && challenge.id === next.id;
        const gate = (index + 1) % 5 === 0;
        return `<a class="arcade-stage ${cleared ? "cleared" : ""} ${selected ? "next-stage" : ""} ${gate ? "checkpoint-stage" : ""}" href="${hrefFor(`/practice?chapter=${challenge.chapter}`)}">
          <span class="arcade-stage-top"><span>${String(index + 1).padStart(2, "0")}</span><span>${cleared ? "CLEARED" : gate ? "CHECKPOINT" : "OPEN"}</span></span>
          <strong>${escapeHtml(lesson.title)}</strong><span class="arcade-stage-unit">${escapeHtml(lesson.unit)}</span>
          <span class="arcade-stage-bottom"><span>${cleared ? "✓ XP logged" : "25 XP · one solve"}</span><span aria-hidden="true">↗</span></span>
        </a>`;
      }).join("")}</div>
      <p class="arcade-footnote">No lives, timers, or streak penalties. Stage clears and XP come from the course server; a puzzle can only pay out once per account.</p>
    </section>`;
    installRevealObserver();
  } catch (error) {
    appView.innerHTML = `<div class="error-message">${escapeHtml(error.message)}</div>`;
  }
}

const toolkitLabControls = {
  sets: [["a", "Members in A", 1, 8, 4, 1], ["b", "Members in B", 1, 8, 5, 1], ["overlap", "Shared members", 0, 4, 2, 1]],
  powers: [["base", "Base", 2, 10, 2, 1], ["power", "Exponent", 0, 6, 3, 1]],
  functions: [["x", "Input x", -5, 5, 4, 1]],
  quadratics: [["a", "Leading coefficient", -3, 3, 1, 1], ["h", "Vertex x-position", -4, 4, 1, 1]],
  inequalities: [["x", "Test value x", -2, 8, 4, 1]],
  logs: [["base", "Log base", 2, 10, 2, 1], ["power", "Exponent", -3, 8, 5, 1]],
  trig: [["angle", "Angle θ", -180, 360, 30, 5]],
  coordinate: [["slope", "Slope m", -4, 4, 2, 0.5], ["intercept", "Intercept b", -4, 4, 1, 0.5]],
  sequences: [["a", "First term a", -5, 10, 3, 1], ["d", "Step size d", -4, 5, 2, 1]],
  binomial: [["n", "Power n", 2, 12, 6, 1], ["r", "Choose r", 0, 6, 2, 1]],
  complex: [["real", "Real part", -5, 5, 3, 1], ["imag", "Imaginary part", -5, 5, 4, 1]],
  counting: [["n", "Available n", 1, 8, 5, 1], ["r", "Arrange r", 0, 5, 3, 1]],
  probability: [["good", "Favourable outcomes", 0, 10, 2, 1], ["total", "Total outcomes", 2, 10, 4, 1]],
  matrices: [["a", "Entry a", -4, 4, 2, 1], ["b", "Entry b", -4, 4, 1, 1], ["c", "Entry c", -4, 4, 3, 1], ["d", "Entry d", -4, 4, 2, 1]],
  vectors: [["magnitude", "Arrow length", 1, 8, 5, 0.5], ["angle", "Direction θ", 0, 360, 35, 5]],
  "3d": [["x", "x-coordinate", -5, 5, 1, 1], ["y", "y-coordinate", -5, 5, 2, 1], ["z", "z-coordinate", -5, 5, 2, 1]],
  conics: [["radius", "Circle radius", 1, 8, 5, 0.5]]
};

function formatMathNumber(number, places = 2) {
  const rounded = Number(number.toFixed(places));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function binomialCoefficient(n, r) {
  if (r < 0 || r > n) return 0;
  let result = 1;
  for (let i = 1; i <= Math.min(r, n - r); i++) result = result * (n - i + 1) / i;
  return Math.round(result);
}

function toolkitGraphPath(fn) {
  const points = [];
  for (let index = 0; index <= 100; index++) {
    const x = -5 + index / 10;
    const y = Math.max(-5, Math.min(5, fn(x)));
    const px = 20 + index * 3.2;
    const py = 95 - y * 15;
    points.push(`${index ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`);
  }
  return points.join(" ");
}

function toolkitSvgAxes() {
  return `<path d="M20 95H340M180 12V178" class="toolkit-axis"/><path d="M20 47H340M20 143H340M100 12V178M260 12V178" class="toolkit-grid"/>`;
}

function toolkitPlot(kind, values) {
  const { a = 0, b = 0, d = 0, h = 0, x = 0, y = 0, z = 0, slope = 0, intercept = 0, angle = 0, real = 0, imag = 0, magnitude = 0, radius = 0, base = 2, power = 0, n = 0, r = 0, good = 0, total = 0, overlap = 0 } = values;
  const pointX = value => 180 + value * 15;
  const pointY = value => 95 - value * 15;
  if (["functions", "quadratics", "coordinate"].includes(kind)) {
    const fn = kind === "functions" ? value => value * value - 2 * value + 3
      : kind === "quadratics" ? value => Math.min(5, a * (value - h) * (value - h) / 3 - 2)
      : value => slope * value + intercept;
    return `<svg viewBox="0 0 360 190" role="img" aria-label="Interactive graph preview">${toolkitSvgAxes()}<path class="toolkit-curve" d="${toolkitGraphPath(fn)}"></path><circle class="toolkit-dot" cx="${pointX(kind === "functions" ? x : h)}" cy="${pointY(fn(kind === "functions" ? x : h))}" r="4"></circle></svg>`;
  }
  if (kind === "trig" || kind === "vectors") {
    const theta = (kind === "trig" ? angle : angle) * Math.PI / 180;
    const length = kind === "trig" ? 63 : Math.min(75, magnitude * 9);
    const cx = 180 + Math.cos(theta) * length;
    const cy = 95 - Math.sin(theta) * length;
    return `<svg viewBox="0 0 360 190" role="img" aria-label="${kind === "trig" ? "Unit circle with a point at the chosen angle" : "Vector arrow on coordinate axes"}">${toolkitSvgAxes()}<circle cx="180" cy="95" r="${kind === "trig" ? 63 : 62}" class="toolkit-orbit"/><line x1="180" y1="95" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" class="toolkit-vector"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" class="toolkit-dot"/></svg>`;
  }
  if (kind === "complex") {
    return `<svg viewBox="0 0 360 190" role="img" aria-label="Complex number plotted on the Argand plane">${toolkitSvgAxes()}<line x1="180" y1="95" x2="${pointX(real)}" y2="${pointY(imag)}" class="toolkit-vector"/><circle cx="${pointX(real)}" cy="${pointY(imag)}" r="4" class="toolkit-dot"/></svg>`;
  }
  if (kind === "conics") return `<svg viewBox="0 0 360 190" role="img" aria-label="Circle with adjustable radius">${toolkitSvgAxes()}<circle cx="180" cy="95" r="${Math.min(70, radius * 11)}" class="toolkit-curve"/></svg>`;
  if (kind === "3d") {
    const px = 180 + (x - y) * 15;
    const py = 100 - z * 12 - (x + y) * 7;
    return `<svg viewBox="0 0 360 190" role="img" aria-label="A point in a three-dimensional coordinate sketch"><path d="M75 145H290M180 165V25M180 105L105 62" class="toolkit-axis"/><circle cx="${px}" cy="${py}" r="5" class="toolkit-dot"/><path d="M180 105L${px} ${py}" class="toolkit-vector"/></svg>`;
  }
  if (kind === "matrices") {
    return `<svg viewBox="0 0 360 190" role="img" aria-label="Two by two matrix with adjustable entries"><path d="M130 48H120V142H130M230 48H240V142H230" class="toolkit-bracket"/><g class="toolkit-matrix">${[[a, b], [values.c, d]].map((row, ri) => row.map((value, ci) => `<text x="${155 + ci * 55}" y="${83 + ri * 38}">${value}</text>`).join("")).join("")}</g></svg>`;
  }
  if (kind === "sets") {
    const shared = Math.min(overlap, a, b);
    const distance = 112 - (shared / Math.min(a, b)) * 82;
    const left = 180 - distance / 2;
    const right = 180 + distance / 2;
    return `<svg viewBox="0 0 360 190" role="img" aria-label="Two sets with ${shared} shared members"><circle cx="${left}" cy="94" r="53" class="toolkit-set-a"/><circle cx="${right}" cy="94" r="53" class="toolkit-set-b"/><text x="${left - 18}" y="99" class="toolkit-set-label">A · ${a}</text><text x="${right + 20}" y="99" class="toolkit-set-label">B · ${b}</text><text x="180" y="158" class="toolkit-set-label">shared: ${shared}</text></svg>`;
  }
  if (kind === "inequalities") {
    const map = value => 20 + (value + 2) * 32;
    return `<svg viewBox="0 0 360 130" role="img" aria-label="Number line showing x greater than 3 and the test value ${x}"><path d="M20 66H340" class="toolkit-axis"/><path d="M180 66H330M320 59L330 66L320 73" class="toolkit-vector"/><circle cx="${map(3)}" cy="66" r="6" class="toolkit-open-point"/><circle cx="${map(x)}" cy="66" r="4" class="toolkit-dot"/><text x="180" y="96">3</text><text x="${map(x)}" y="48">x = ${x}</text></svg>`;
  }
  if (kind === "probability") {
    const chance = total ? Math.min(good, total) / total : 0;
    return `<svg viewBox="0 0 360 120" role="img" aria-label="Probability bar showing ${formatMathNumber(chance * 100, 0)} percent favourable outcomes"><rect x="25" y="43" width="310" height="24" class="toolkit-track"/><rect x="25" y="43" width="${310 * chance}" height="24" class="toolkit-bar"/><text x="25" y="91">0</text><text x="335" y="91">1</text><text x="180" y="29">favourable / possible</text></svg>`;
  }
  if (kind === "logs") {
    const argument = Math.max(0.1, Math.min(10.1, base ** power));
    const markerX = 20 + (argument - 0.1) * 32;
    const markerY = pointY(power);
    return `<svg viewBox="0 0 360 190" role="img" aria-label="Logarithm curve for base ${base}">${toolkitSvgAxes()}<path class="toolkit-curve" d="${toolkitGraphPath(value => Math.log(Math.max(0.1, value + 5.1)) / Math.log(base))}"/><circle cx="${markerX.toFixed(1)}" cy="${markerY}" r="4" class="toolkit-dot"/></svg>`;
  }
  if (kind === "powers") {
    const exponents = Array.from({ length: 7 }, (_, index) => power + index - 3);
    return toolkitBars(exponents.map(exponent => base ** exponent), exponents.map(String));
  }
  const terms = kind === "sequences" ? Array.from({ length: 7 }, (_, index) => a + index * d)
    : kind === "binomial" ? Array.from({ length: values.n + 1 }, (_, index) => binomialCoefficient(values.n, index))
    : kind === "counting" ? Array.from({ length: Math.min(n, 6) + 1 }, (_, count) => {
      let ways = 1;
      for (let step = 0; step < count; step++) ways *= n - step;
      return ways;
    })
    : [0.2, 0.45, 0.3, 0.65, 0.4, 0.8];
  return toolkitBars(terms);
}

function toolkitBars(terms, labels = terms.map((_, index) => String(index + 1))) {
  const largest = Math.max(1, ...terms.map(Math.abs));
  const bars = terms.map((term, index) => {
    const height = Math.max(3, Math.abs(term) / largest * 92);
    const center = 180 - (terms.length - 1) * 22.5 + index * 45;
    return `<rect x="${center - 12}" y="${130 - height}" width="25" height="${height}" rx="1" class="toolkit-bar"/><text x="${center}" y="148">${labels[index]}</text>`;
  }).join("");
  return `<svg viewBox="0 0 360 165" role="img" aria-label="Live number pattern preview"><path d="M20 130H340" class="toolkit-axis"/>${bars}</svg>`;
}

function toolkitLabSummary(kind, values) {
  const { a = 0, b = 0, d = 0, h = 0, x = 0, y = 0, slope = 0, intercept = 0, angle = 0, real = 0, imag = 0, magnitude = 0, radius = 0, base = 2, power = 0, n = 0, r = 0, good = 0, total = 0, c = 0, z = 0, overlap = 0 } = values;
  switch (kind) {
    case "sets": return `|A ∪ B| = |A| + |B| − |A ∩ B| = ${a} + ${b} − ${Math.min(overlap, a, b)} = <strong>${a + b - Math.min(overlap, a, b)}</strong>.`;
    case "powers": return `${base}<sup>${power}</sup> = <strong>${base ** power}</strong>. Same-base multiplication adds exponents: ${base}<sup>2</sup> × ${base}<sup>3</sup> = ${base}<sup>5</sup>.`;
    case "functions": return `f(${x}) = ${x}² − 2(${x}) + 3 = <strong>${x * x - 2 * x + 3}</strong>. Change x to watch the input-output pair move on the curve.`;
    case "quadratics": return `f(x) = ${a}(x − ${h})² − 2. ${a > 0 ? `Its minimum is at (${h}, −2); it opens upward.` : a < 0 ? `Its maximum is at (${h}, −2); it opens downward.` : `It is the constant function y = −2.`}`;
    case "inequalities": return `For 3x − 2 > 7, test x = ${x}: left side = <strong>${3 * x - 2}</strong>. The boundary is x = 3; equality itself is not included.`;
    case "logs": return `log<sub>${base}</sub>(${base}<sup>${power}</sup>) = <strong>${power}</strong>. A logarithm asks which exponent produced the input.`;
    case "trig": {
      const radians = angle * Math.PI / 180;
      return `At ${angle}°, (cos θ, sin θ) ≈ <strong>(${formatMathNumber(Math.cos(radians))}, ${formatMathNumber(Math.sin(radians))})</strong>. The point stays on x² + y² = 1.`;
    }
    case "coordinate": return `y = ${slope}x + ${intercept}. Its slope is <strong>${slope}</strong>; where it crosses the vertical axis, y = ${intercept}.`;
    case "sequences": return `a₇ = ${a} + 6(${values.d}) = <strong>${a + 6 * values.d}</strong>. Seven terms add to ${7 * (2 * a + 6 * values.d) / 2}.`;
    case "binomial": return `The coefficient of a<sup>${n - r}</sup>b<sup>${r}</sup> is <strong>${n}C${r} = ${binomialCoefficient(n, r)}</strong>.`;
    case "complex": return `z = ${real} + ${imag}i; |z| = √(${real}² + ${imag}²) = <strong>${formatMathNumber(Math.hypot(real, imag))}</strong>.`;
    case "counting": {
      const used = Math.min(r, n);
      let arrangements = 1;
      for (let i = 0; i < used; i++) arrangements *= n - i;
      return `Arrange ${used} of ${n} different choices: ${n}P${used} = <strong>${arrangements}</strong>. Order matters, so each order is a new outcome.`;
    }
    case "probability": {
      const possible = Math.max(1, total);
      const favourable = Math.min(good, possible);
      return `P(event) = favourable / total = <strong>${favourable}/${possible} = ${formatMathNumber(favourable / possible)}</strong>.`;
    }
    case "matrices": return `det A = ad − bc = (${a} × ${d}) − (${b} × ${c}) = <strong>${a * d - b * c}</strong>. A zero determinant means A has no inverse.`;
    case "vectors": {
      const radians = angle * Math.PI / 180;
      const vx = magnitude * Math.cos(radians);
      const vy = magnitude * Math.sin(radians);
      return `a ≈ (<strong>${formatMathNumber(vx)}, ${formatMathNumber(vy)}</strong>), |a| = ${magnitude}. The arrow's direction changes its components, not its length.`;
    }
    case "3d": return `Distance from the origin = √(${x}² + ${y}² + ${z}²) = <strong>${formatMathNumber(Math.hypot(x, y, z))}</strong>.`;
    case "conics": return `x² + y² = ${radius}² = ${formatMathNumber(radius * radius)}. Every point on this circle stays ${radius} units from its centre.`;
    default: return "Move a control and watch the mathematical relationship change.";
  }
}

function renderToolkitLab(module) {
  const controls = toolkitLabControls[module.lab] || [];
  return `<section class="toolkit-lab view-reveal" aria-labelledby="toolkit-lab-title">
    <div class="toolkit-lab-heading"><span class="card-eyebrow">OPEN THE MINI-LAB</span><h2 id="toolkit-lab-title">Change a number. See what it changes.</h2><p>No hidden steps: move a control and read the rule underneath.</p></div>
    <div class="toolkit-lab-body"><div class="toolkit-controls">${controls.map(([key, label, min, max, value, step]) => `<label class="toolkit-control">${label}<input type="range" min="${min}" max="${max}" value="${value}" step="${step}" data-toolkit-control="${key}"><output data-toolkit-value="${key}">${value}</output></label>`).join("")}</div>
      <div class="toolkit-visual" id="toolkit-visual">${toolkitPlot(module.lab, Object.fromEntries(controls.map(([key, , , , value]) => [key, value])))}</div></div>
    <p class="toolkit-reading" id="toolkit-reading" aria-live="polite"></p>
  </section>`;
}

function updateToolkitLab(module) {
  const page = document.querySelector(".toolkit-page");
  if (!page) return;
  const descriptor = toolkits.find(item => item.id === module);
  if (!descriptor) return;
  const controls = toolkitLabControls[descriptor.lab] || [];
  const values = {};
  controls.forEach(([key, , , , fallback]) => {
    const input = page.querySelector(`[data-toolkit-control="${key}"]`);
    const value = input ? Number(input.value) : fallback;
    values[key] = value;
    const output = page.querySelector(`[data-toolkit-value="${key}"]`);
    if (output) output.textContent = formatMathNumber(value, 1);
  });
  if (descriptor.lab === "binomial" || descriptor.lab === "counting") {
    const second = page.querySelector('[data-toolkit-control="r"]');
    if (second) {
      second.max = String(values.n);
      if (values.r > values.n) {
        second.value = String(values.n);
        values.r = values.n;
        page.querySelector('[data-toolkit-value="r"]').textContent = String(values.n);
      }
    }
  }
  if (descriptor.lab === "probability") {
    const totalControl = page.querySelector('[data-toolkit-control="total"]');
    if (values.total < values.good) {
      totalControl.value = String(values.good);
      values.total = values.good;
      page.querySelector('[data-toolkit-value="total"]').textContent = String(values.good);
    }
  }
  if (descriptor.lab === "sets") {
    const sharedControl = page.querySelector('[data-toolkit-control="overlap"]');
    sharedControl.max = String(Math.min(values.a, values.b));
    if (values.overlap > Math.min(values.a, values.b)) {
      sharedControl.value = sharedControl.max;
      values.overlap = Number(sharedControl.value);
      page.querySelector('[data-toolkit-value="overlap"]').textContent = sharedControl.value;
    }
  }
  page.querySelector("#toolkit-visual").innerHTML = toolkitPlot(descriptor.lab, values);
  const reading = page.querySelector("#toolkit-reading");
  reading.innerHTML = toolkitLabSummary(descriptor.lab, values);
  if (window.anime && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.anime({ targets: reading, opacity: [0.65, 1], translateY: [4, 0], duration: 220, easing: "easeOutQuad" });
  }
}

function renderToolkitHub() {
  const cleared = new Set(clearedToolkits());
  const nextRoom = toolkits.find(module => !cleared.has(module.id)) || toolkits[0];
  const allCleared = cleared.size === toolkits.length;
  const cards = toolkits.map((module, index) => {
    const done = cleared.has(module.id);
    return `<a class="toolkit-card view-reveal ${done ? "is-cleared" : ""}" href="${hrefFor(`/toolkit/${module.id}`)}">
      <span class="toolkit-card-meta"><span>${String(index + 1).padStart(2, "0")} / ${String(toolkits.length).padStart(2, "0")}</span><span>${done ? "TRIAL CLEARED" : escapeHtml(module.family)}</span></span>
      <strong>${escapeHtml(module.title)}</strong><span class="toolkit-card-intro">${escapeHtml(module.intro)}</span>
      <span class="toolkit-card-bottom"><span>${done ? "✓ +10 training XP" : `${escapeHtml(module.level)} · +10 XP`}</span><span aria-hidden="true">↗</span></span>
    </a>`;
  }).join("");
  return `<section class="toolkit-hero toolkit-parallax view-reveal">
    <span class="toolkit-orbit-mark" data-depth="0.045" aria-hidden="true">⌘</span>
    <div class="toolkit-hero-copy"><span class="page-eyebrow">CALCulator · JEE MATH TOOLKIT</span><h1 class="page-title">The tools behind<br>the <em>big ideas.</em></h1>
      <p class="page-intro">A calculus learner still needs algebra, shapes, patterns, and a way to count. These ${toolkits.length} short training rooms start with the plain idea, then let you move the maths around for yourself.</p>
      <a class="primary-action" href="${hrefFor(`/toolkit/${nextRoom.id}`)}">${allCleared ? "Replay a training room" : "Resume a training room"} <span aria-hidden="true">→</span></a></div>
    <span class="toolkit-hero-stamp" data-depth="0.02" aria-hidden="true">${toolkits.length}<br><small>TOOLS</small></span>
  </section>
  ${toolkitProgress()}
  <section class="toolkit-campaign">
    <div class="section-head"><div><span class="section-label">YOUR TRAINING ROOMS</span><h2>Pick a tool. Make it make sense.</h2></div><span class="mastery-tag">${cleared.size} / ${toolkits.length} CLEARED</span></div>
    <div class="toolkit-grid">${cards}</div>
    <p class="toolkit-disclaimer">This is a foundation-and-calculus companion for JEE Main and Advanced, not a replacement for the complete JEE Mathematics syllabus or official exam materials. Toolkit XP is kept separate from the calculus leaderboard.</p>
  </section>`;
}

function renderToolkitModule(module) {
  const cleared = clearedToolkits().includes(module.id);
  const quizDone = clearedToolkitChecks.has(module.id);
  return `<article class="toolkit-page view-reveal" data-toolkit-id="${module.id}">
    <div class="toolkit-module-top"><a class="quiet-action" href="${hrefFor("/toolkit")}">← All training rooms</a><span class="mastery-tag">${escapeHtml(module.family)} · ${String(toolkits.indexOf(module) + 1).padStart(2, "0")} / ${toolkits.length}</span></div>
    <header class="toolkit-module-hero toolkit-parallax"><span class="page-eyebrow">JEE MATH TOOLKIT · ${escapeHtml(module.level)}</span><h1 class="page-title">${escapeHtml(module.title)}</h1><p class="page-intro">${escapeHtml(module.intro)}</p><span class="toolkit-hero-stamp" data-depth="0.025" aria-hidden="true">∴</span></header>
    ${toolkitProgress()}
    <section class="toolkit-explainer view-reveal"><span class="card-eyebrow">START WITH THE PICTURE</span><h2>What is the idea?</h2><p>${escapeHtml(module.plain)}</p></section>
    ${renderToolkitLab(module)}
    <section class="toolkit-formulas view-reveal"><div class="section-head"><div><span class="section-label">KEEP THESE CLOSE</span><h2>Useful rules, with their conditions.</h2></div><span class="mastery-tag">JEE FOUNDATION</span></div>
      <div class="toolkit-formula-grid">${module.formulas.map(([name, formula, note]) => `<article class="toolkit-formula"><span>${escapeHtml(name)}</span><strong class="math-expression">${escapeHtml(formula)}</strong><p>${escapeHtml(note)}</p></article>`).join("")}</div>
    </section>
    <aside class="toolkit-exam-note view-reveal"><span class="card-eyebrow">WHY THIS TOOL EARNS ITS PLACE</span><h2>Where it turns up</h2><p>${escapeHtml(module.use)}</p><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(module.search)}" target="_blank" rel="noopener noreferrer">Find a JEE lesson on this topic ↗</a></aside>
    <section class="toolkit-mission view-reveal"><div class="toolkit-mission-heading"><span class="card-eyebrow">QUICK CHECK · +10 TOOLKIT XP</span><h2>Try one without the walkthrough.</h2><p>${escapeHtml(module.mission)}</p></div>
      <form class="toolkit-check" id="toolkit-check" data-toolkit-id="${module.id}"><label class="sr-only" for="toolkit-answer">Your answer</label><input id="toolkit-answer" name="answer" maxlength="30" autocomplete="off" placeholder="Your answer…" required><button type="submit" class="primary-action">Check it</button></form>
      <p class="toolkit-feedback" id="toolkit-feedback" aria-live="polite">${quizDone ? "That reasoning checked out. Log the clear when you're ready." : ""}</p>
      <div class="toolkit-clear-row"><button type="button" class="primary-action" id="toolkit-log-clear" ${quizDone && !cleared ? "" : "hidden"}>${learnerId ? "Log this training clear · +10 XP" : "Sign in to save this clear"}</button><span class="toolkit-clear-status" id="toolkit-clear-status" aria-live="polite">${cleared ? "Training clear saved to your account." : ""}</span></div>
      <p class="toolkit-hint"><strong>Hint:</strong> ${escapeHtml(module.hint)}</p>
    </section>
    <div class="toolkit-module-pagination"><a class="quiet-action" href="${hrefFor(`/toolkit/${toolkits[(toolkits.indexOf(module) + toolkits.length - 1) % toolkits.length].id}`)}">← Previous room</a><a class="primary-action" href="${hrefFor(`/toolkit/${toolkits[(toolkits.indexOf(module) + 1) % toolkits.length].id}`)}">Next training room →</a></div>
  </article>`;
}

async function completeToolkit(moduleId) {
  if (!clearedToolkitChecks.has(moduleId)) return;
  if (!learnerId) {
    location.hash = "/account";
    return;
  }
  const button = document.querySelector("#toolkit-log-clear");
  const status = document.querySelector("#toolkit-clear-status");
  button.disabled = true;
  status.textContent = "Saving this clear to your account…";
  try {
    const result = await requestJson("/api/toolkit/complete", {
      method: "POST",
      body: JSON.stringify({ moduleId })
    });
    profile = { ...profile, toolkits: result.toolkits };
    const progress = document.querySelector(".toolkit-progress");
    if (progress) progress.outerHTML = toolkitProgress();
    button.hidden = true;
    status.textContent = result.alreadyCompleted ? "Already in your training log." : "Training clear saved · +10 toolkit XP.";
    if (window.anime && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.anime({ targets: ".toolkit-progress", scale: [0.985, 1], opacity: [0.8, 1], duration: 420, easing: "easeOutQuad" });
    }
  } catch (error) {
    status.textContent = error.message;
    button.disabled = false;
  }
}

function checkToolkitAnswer(event) {
  event.preventDefault();
  const form = event.target;
  const moduleId = form.dataset.toolkitId;
  const module = toolkits.find(item => item.id === moduleId);
  const answer = new FormData(form).get("answer").toLowerCase().replace(/[−–]/g, "-").replace(/\s+/g, "");
  const accepted = module.answers.map(value => value.toLowerCase().replace(/[−–]/g, "-").replace(/\s+/g, ""));
  const feedback = document.querySelector("#toolkit-feedback");
  const button = document.querySelector("#toolkit-log-clear");
  if (accepted.includes(answer)) {
    clearedToolkitChecks.add(moduleId);
    feedback.textContent = "Yes. That checks out. You’ve got the move.";
    feedback.classList.add("is-correct");
    button.hidden = clearedToolkits().includes(moduleId);
    if (window.anime && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.anime({ targets: ".toolkit-mission", borderColor: ["#66502e", "#8a9a54"], duration: 380, easing: "easeOutQuad" });
    }
  } else {
    feedback.textContent = "Not quite yet. Try one more time, or use the hint below.";
    feedback.classList.remove("is-correct");
  }
}

async function renderPractice(chapterNumber = "") {
  currentChallenge = null;
  appView.innerHTML = `<div class="loading-state">Loading this week's puzzles…</div>`;
  try {
    const data = await requestJson("/api/challenges");
    challengeList = data.challenges;
    const solved = new Set(solvedChallenges());
    const selectedChapter = Number(chapterNumber);
    currentChallenge = challengeList.find(item => item.chapter === selectedChapter)
      || challengeList.find(item => !solved.has(item.id))
      || challengeList[0];
    appView.innerHTML = buildPracticeView(solved);
    fillChallenge(currentChallenge);
    document.querySelector("#challenge-form").addEventListener("submit", submitChallenge);
  } catch (error) {
    appView.innerHTML = `<div class="error-message">${escapeHtml(error.message)}</div>`;
  }
}

function buildPracticeView(solved) {
  const count = solved.size;
  const percent = Math.round(count / 20 * 100);
  return `<div class="route-head view-reveal"><div><span class="page-eyebrow">CALCulator ARCADE · SHOW YOUR WORKING</span><h1 class="page-title">The <em>challenge run.</em></h1></div>
      <a class="quiet-action" href="${hrefFor("/leaderboard")}">See the leaderboard ↗</a></div>
    <div id="rank-summary">${rankProgress(profile.score || 0, true)}</div>
    <p class="practice-intro view-reveal">Twenty JEE-style checkpoints travel from first slopes to calculus applications. A correct answer adds 25 server-verified XP; reading a lesson adds 5. Each answer is checked and saved on the course server.</p>
    <div class="practice-shell view-reveal">
      <section class="challenge-panel"><div class="challenge-topline"><span id="puzzle-chapter-label">CALCULUS PUZZLE</span><span id="puzzle-count">01 / 20</span></div>
        <h2 id="challenge-prompt">Loading a question…</h2>
        <div class="challenge-hint">Go at your own pace. A number, a short expression, or a word is fine. There is no timer; each cleared stage pays XP once.</div>
        <form class="challenge-form" id="challenge-form"><label class="sr-only" for="answer-input">Your answer</label><input id="answer-input" autocomplete="off" placeholder="Show what you think…" maxlength="100"><button type="submit">Check this</button></form>
        <div class="feedback-message" id="challenge-feedback" aria-live="polite"></div>
        <div class="name-row"><span>PUBLIC LEADERBOARD NAME</span>${learnerId
          ? `<span class="signed-in-name">${escapeHtml(learnerName)}</span><a href="${hrefFor("/account")}">Change in account settings ↗</a>`
          : `<span class="signed-in-name">Sign in to check answers and keep your points.</span><a href="${hrefFor("/account")}">Create a learner account ↗</a>`}</div>
      </section>
      <aside class="score-panel"><div>
        <div class="score-card"><div class="score-label">CAMPAIGN XP</div><div class="score-value" id="score-value">${profile.score || 0}</div><div class="score-caption">${rankForScore(profile.score || 0).name} · saved to your account</div></div>
        <div class="score-card"><div class="score-label">STAGES CLEARED</div><div class="score-value" id="solved-value">${count}</div><div class="score-caption">one original calculus question at a time</div></div>
        <div class="score-card"><div class="score-label">LESSONS LOGGED</div><div class="score-value" id="chapter-progress-value">${markedLessons().length} / 20</div><div class="score-caption">stages read and recorded by the server</div></div>
      </div><p class="score-footnote">${learnerId ? "Your points, solved questions, and lessons are linked to your secure account." : "Puzzle prompts are free to explore. Sign in to check your answer and keep points on the shared board."}</p></aside>
    </div>
    <div class="progress-card view-reveal"><div class="progress-label"><span>PUZZLES SOLVED</span><span id="puzzle-progress-label">${count} / 20 · ${percent}%</span></div><div class="progress-bar wide"><div class="progress-fill" id="puzzle-progress-bar" style="width:${percent}%"></div></div></div>
    <div class="challenge-list view-reveal" id="challenge-list-grid">${challengeList.map((challenge, index) => {
      const chapter = lessons[challenge.chapter - 1];
      const finished = solved.has(challenge.id);
      return `<button class="challenge-item ${finished ? "done" : ""} ${currentChallenge && currentChallenge.id === challenge.id ? "active" : ""}" data-challenge="${escapeHtml(challenge.id)}" ${finished ? "disabled" : ""}>
        <span class="challenge-dot">${finished ? "✓" : String(index + 1).padStart(2, "0")}</span><span>${escapeHtml(chapter.title)}</span><span class="challenge-xp">${finished ? "CLEAR" : "+25 XP"}</span></button>`;
    }).join("")}</div>
    <p class="ranking-footnote" id="server-warning" hidden>The course server could not be reached. Learning notes and simulations still work; start the app server to sync your score or load the leaderboard.</p>`;
}

function fillChallenge(challenge) {
  if (!challenge) return;
  currentChallenge = challenge;
  const number = challengeList.findIndex(item => item.id === challenge.id) + 1;
  document.querySelector("#puzzle-chapter-label").textContent = `LESSON ${String(challenge.chapter).padStart(2, "0")} · ${lessons[challenge.chapter - 1].unit}`;
  document.querySelector("#puzzle-count").textContent = `${String(number).padStart(2, "0")} / 20`;
  document.querySelector("#challenge-prompt").textContent = challenge.prompt;
  document.querySelector("#answer-input").value = "";
  const feedback = document.querySelector("#challenge-feedback");
  feedback.textContent = solvedChallenges().includes(challenge.id)
    ? "You've already cracked this one; choose any other open puzzle."
    : "";
  feedback.className = "feedback-message";
}

function renderLeaderboard(data) {
  const ownPlace = data.players.findIndex(player => player.id === learnerId) + 1;
  const playerRows = data.players.length
    ? `<div class="ranking-header"><span>PLACE</span><span>LEARNER</span><span>XP</span><span style="text-align:right">CLEARED</span></div>${data.players.map((player, index) => `<div class="ranking-row ${player.id === learnerId ? "me" : ""}">
        <span class="ranking-rank">${String(index + 1).padStart(2, "0")}</span><span class="ranking-name">${escapeHtml(player.name)}${player.id === learnerId ? " · YOU" : ""}</span><span class="ranking-score">${player.score}</span><span class="ranking-solved">${player.solved} puzzles</span>
      </div>`).join("")}`
    : `<div class="ranking-empty">Nobody's on the board yet. Clear a calculus stage to make the first mark.</div>`;
  appView.innerHTML = `<section class="ranking-banner view-reveal"><span class="page-eyebrow">THE SERVER-WIDE CAMPAIGN BOARD</span><h1 class="page-title">Earn your <em>place.</em></h1><p class="page-intro">Every XP point comes from a solved stage or a lesson you finished. Your rank follows your account between devices; leaderboard names are the display names learners chose.</p></section>
    <div class="home-stats view-reveal"><div class="stat-block"><div class="stat-number">${data.totalPlayers}</div><div class="stat-description">LEARNERS ON THIS SERVER</div></div><div class="stat-block"><div class="stat-number">${data.players.reduce((total, player) => total + player.solved, 0)}</div><div class="stat-description">PUZZLES FIGURED OUT</div></div><div class="stat-block"><div class="stat-number">${ownPlace || "—"}</div><div class="stat-description">YOUR PLACE · ${ownPlace ? "ON THE BOARD" : "SOLVE A PUZZLE FIRST"}</div></div></div>
    <section class="ranking-panel view-reveal">${playerRows}</section>
    <p class="ranking-footnote">Scores are server-verified XP: 25 for a first correct stage clear and 5 for logging a lesson. No timers and no prizes for rushing. Names are public; share a nickname.</p>
    <div class="lesson-actions view-reveal"><a class="primary-action" href="${hrefFor("/arcade")}">Choose a stage →</a><a class="quiet-action" href="${chapterPath(firstIncompleteChapter())}">Back to the campaign ↗</a></div>`;
}

async function renderRankings() {
  appView.innerHTML = `<div class="loading-state">Checking the shared board…</div>`;
  try {
    const data = await requestJson("/api/leaderboard");
    renderLeaderboard(data);
  } catch (error) {
    appView.innerHTML = `<span class="page-eyebrow">THE SHARED SCOREBOARD</span><h1 class="page-title">Keep good <em>company.</em></h1><p class="practice-intro">The leaderboard lives on the course server. That means the server needs to be running before we can read or update it.</p><div class="error-message">${escapeHtml(error.message)}</div><a class="action-button" style="margin-top:14px" href="${hrefFor("/practice")}">Try a problem again ↗</a>`;
  }
}

function renderAccount() {
  if (learnerId) {
    return `<section class="account-sheet view-reveal"><span class="page-eyebrow">YOUR WORK, UNDER YOUR OWN NAME</span><h1 class="page-title">A place to <em>come back to.</em></h1>
      <p class="page-intro">Signed in as <strong>${escapeHtml(profile.loginName || learnerName)}</strong>. Your stage clears, toolkit rooms, private notes, and review schedule travel with your account.</p>
      <div class="account-stats"><div><span>STAGES READ</span><strong>${markedLessons().length} / 20</strong></div><div><span>CHALLENGES CLEARED</span><strong>${solvedChallenges().length}</strong></div><div><span>CAMPAIGN XP</span><strong>${profile.score || 0}</strong></div><div><span>TOOLKIT ROOMS</span><strong>${clearedToolkits().length} / ${toolkits.length}</strong></div><div><span>PHYSICS LABS</span><strong>${Object.keys(profile.physics || {}).length} / 14</strong></div></div>
      <form class="account-form" id="profile-form"><label for="profile-name">PUBLIC NAME ON THE LEADERBOARD</label><input id="profile-name" maxlength="24" value="${escapeHtml(learnerName)}" required><p>Your sign-in username is not shown on the public leaderboard. Only your chosen display name and score are visible.</p><button class="primary-action" type="submit">Save my display name</button></form>
      <div class="account-form-error" id="account-feedback" aria-live="polite"></div>
      <button class="quiet-action sign-out" id="sign-out">Sign out of this browser</button>
      <p class="account-security-note">Keep your password safe. This standalone course does not use email, so it cannot send password-reset links. The server operator should keep encrypted, access-controlled backups of <code>fieldnotes.sqlite</code>.</p>
    </section>`;
  }

  const registering = accountMode === "register";
  return `<section class="account-sheet view-reveal"><span class="page-eyebrow">A PRIVATE SPACE FOR YOUR PROGRESS</span><h1 class="page-title">${registering ? "Keep what you <em>figure out.</em>" : "Good to see you <em>again.</em>"}</h1>
    <p class="page-intro">${registering ? "Make a simple learner account to sync your notes, flashcard reviews, lessons, and honest practice points across devices. Reading the course stays free." : "Sign in to pick up your notebook, review schedule, and course progress."}</p>
    <form class="account-form" id="account-form">
      <label for="account-username">USERNAME</label><input id="account-username" name="username" type="text" minlength="3" maxlength="24" pattern="[A-Za-z0-9][A-Za-z0-9_.\\-]{2,23}" autocomplete="username" required placeholder="letters, numbers, _ . -">
      ${registering ? `<label for="account-display-name">PUBLIC DISPLAY NAME <span>OPTIONAL</span></label><input id="account-display-name" name="name" type="text" maxlength="24" autocomplete="nickname" placeholder="The name other learners will see">` : ""}
      <label for="account-password">PASSWORD</label><input id="account-password" name="password" type="password" minlength="12" maxlength="128" autocomplete="${registering ? "new-password" : "current-password"}" required placeholder="${registering ? "At least 12 characters" : "Your password"}">
      <p>${registering ? "12 characters or more. A passphrase is easier to remember. This course never needs your email address." : "Sign-in errors are rate-limited. Check your username and try again."}</p>
      <button class="primary-action" id="account-submit" type="submit">${registering ? "Create my learner account" : "Sign in"}</button>
    </form>
    <div class="account-form-error" id="account-feedback" aria-live="polite"></div>
    <button class="account-switch" id="account-switch">${registering ? "Already on CALCulator? Sign in →" : "New to CALCulator? Create an account →"}</button>
    <p class="account-security-note">Your password is salted and hashed on the course server. Sessions use an HttpOnly cookie; your password never goes to the browser's score board or a video site. Use a unique password and share only a nickname.</p>
    </section>`;
}

async function renderNotes() {
  noteMap = new Map();
  if (serverAvailable && learnerId) {
    try {
      const data = await requestJson("/api/notes");
      noteMap = new Map(data.notes.map(note => [note.chapter, note.body]));
    } catch {
      markServerStatus(false, "Server offline");
    }
  }
  return `<section class="notes-cover view-reveal"><div class="route-head"><div><span class="page-eyebrow">CALCulator · FORMULA LOADOUT</span><h1 class="page-title">The formula <em>deck.</em></h1></div><button class="primary-action" id="print-notes">Print / save PDF ↗</button></div>
      <p class="page-intro">A printable map of JEE calculus: standard results, exam moves, and the conditions that make each formula valid. Open a stage for a step-by-step example; your own notes stay private to your learner account.</p></section>
    <section class="personal-notebook view-reveal"><div><span class="card-eyebrow">YOUR OWN WORKING</span><h2>Private study notes</h2><p>Write your own explanation, a question, or a place you got stuck. Notes stay on the course server; use a nickname and skip anything personal.</p></div>
      <div class="notebook-controls"><label for="note-chapter">CHAPTER</label><select id="note-chapter">${lessons.map((chapter, index) => `<option value="${index + 1}">${String(index + 1).padStart(2, "0")} · ${escapeHtml(chapter.title)}</option>`).join("")}</select></div>
      <label class="sr-only" for="personal-note">Write your chapter note</label><textarea id="personal-note" maxlength="5000" rows="6" placeholder="${!serverAvailable ? "Start the course server to save private notes." : !learnerId ? "Sign in to save your notes on the course server." : "What made sense? What should you try again?"}" ${serverAvailable && learnerId ? "" : "disabled"}>${escapeHtml(noteMap.get(1) || "")}</textarea>
      <div class="notebook-footer"><span id="note-save-status">${!serverAvailable ? "The server is offline; formula notes are still available." : !learnerId ? "Create a free account to keep private notes." : "Private to your account · Up to 5,000 characters per lesson"}</span><button class="primary-action" id="save-note" ${serverAvailable && learnerId ? "" : "disabled"}>Save my note</button></div>
      <div class="notebook-footnote" id="note-privacy">Private to your learner ID · Up to 5,000 characters per lesson</div>
    </section>
    <section class="formula-notes-section view-reveal"><div class="section-head"><div><span class="section-label">EXAM REFERENCE</span><h2>${formulaDeck.reduce((total, chapter) => total + chapter.formulas.length, 0)} formulas across the campaign.</h2></div></div>
      <div class="notes-collection">${lessons.map((chapter, index) => `<a class="note-page view-reveal" href="${chapterPath(index + 1)}">
        <span class="note-index">${String(index + 1).padStart(2, "0")}</span>
        <span><span class="note-title">${escapeHtml(chapter.title)}</span><span class="note-summary">${escapeHtml(formulaDeck[index].syllabus)}</span></span>
        <span class="note-formula">${formulaDeck[index].formulas.slice(0, 3).map(([name, expression]) => `<span><strong>${escapeHtml(name)}</strong> · ${escapeHtml(expression)}</span>`).join("")}<span class="note-more-formulas">+ ${formulaDeck[index].formulas.length - 3} more · open stage</span></span></a>`).join("")}</div>
      <p class="print-tip">This notebook includes standard formulas and worked JEE methods, grouped by stage. Use your browser's print dialog to save the complete formula deck as a PDF.</p></section>`;
}

function renderResources() {
  const videos = channels.map(channel => `<article class="resource-panel view-reveal">
    <span class="resource-type">${escapeHtml(channel.kind)}</span><h2>${escapeHtml(channel.name)}</h2><p>${escapeHtml(channel.description)}</p><div class="tiny-label" style="margin-top:9px">${escapeHtml(channel.chapters)}</div>
    <a class="action-button" href="https://www.youtube.com/results?search_query=${encodeURIComponent(channel.query)}" target="_blank" rel="noopener noreferrer">Search the channel ↗</a></article>`).join("");
  const topics = lessons.map((chapter, index) => `<li><strong>${String(index + 1).padStart(2, "0")} · ${escapeHtml(chapter.title)}</strong><br>${escapeHtml(chapter.videos.join(" · "))} — <a class="prerequisite-link" style="display:inline" href="https://www.youtube.com/results?search_query=${encodeURIComponent(`${chapter.videoSearch} ${chapter.videos.join(" ")}`)}" target="_blank" rel="noopener noreferrer">Find this topic on YouTube ↗</a></li>`).join("");
  return `<div class="route-head view-reveal"><div><span class="page-eyebrow">A FEW GOOD TEACHERS, DIFFERENT ANGLES</span><h1 class="page-title">Go a little <em>deeper.</em></h1></div></div>
    <p class="resource-intro view-reveal">Videos can be a great second explanation. These search links land on each channel's current lessons instead of relying on links to specific videos that may have disappeared.</p>
    <div class="resource-grid">${videos}</div><article class="lesson-card view-reveal" style="margin-top:14px"><span class="card-eyebrow">A SHORT READING LIST</span><h2>Topic-by-topic video searches</h2><p>Each lesson has its own search, matched to the right concept. Results come from YouTube search, so always check the channel and course level that suits you.</p><ul class="reference-list">${topics}</ul></article>
    <article class="lesson-card view-reveal" style="margin-top:13px"><span class="card-eyebrow">A HELPFUL STUDY ORDER</span><h2>For JEE Main & Advanced</h2><p>Make the foundation sturdy before sprinting ahead: functions → limits & continuity → derivatives → graphs & applications → antiderivatives → definite integrals → techniques & area → differential equations. Once those feel familiar, revisit mixed past-paper problems. Use the chapter map and each channel's playlists to build your own path.</p></article>`;
}

async function renderFlashcards() {
  if (!learnerId) {
    appView.innerHTML = `<section class="ranking-banner view-reveal"><span class="page-eyebrow">YOUR OWN DECK, ON YOUR OWN TIME</span><h1 class="page-title">Let it <em>stick.</em></h1><p class="page-intro">Free to read; your personal review schedule needs a learner account. Sign in once, and the same cards follow you across devices.</p></section><a class="primary-action" style="margin-top:16px" href="${hrefFor("/account")}">Create a free account →</a>`;
    return;
  }
  appView.innerHTML = `<div class="loading-state">Getting your review cards…</div>`;
  try {
    const result = await requestJson("/api/flashcards");
    const dueCards = result.cards.filter(card => card.due);
    const cards = dueCards.length ? dueCards : result.cards;
    appView.innerHTML = `<div class="route-head view-reveal"><div><span class="page-eyebrow">A SHORT PRACTICE SESSION</span><h1 class="page-title">Give it a <em>second look.</em></h1>
      <p class="page-intro">${result.dueCount ? `${result.dueCount} cards are ready for review.` : "You have seen today's cards. Take an early look at the next ones, or go work a problem."} The questions start simple; the spaced intervals stretch as a connection sticks.</p></div></div>
      <section class="review-summary view-reveal"><span id="review-remaining">${result.dueCount} READY TO REVIEW</span><span>·</span><span>${result.total} CARDS IN THE DECK</span></section>
      <section class="flashcard-stage view-reveal"><div class="flashcard-heading"><span class="card-eyebrow" id="card-chapter">CARD 01</span><span class="mastery-tag" id="card-interval">NEW</span></div>
        <div class="flashcard" id="flashcard"><span class="flashcard-side">FROM MEMORY</span><h2 id="card-front"></h2><div class="flashcard-answer" id="card-back" hidden></div></div>
        <button class="primary-action reveal-card" id="reveal-card">Turn the card over <span>↗</span></button>
        <div class="card-rating" id="card-rating" hidden><span class="card-eyebrow">BE HONEST; THIS IS FOR YOU</span><div class="rating-buttons">
          <button class="rating-button rating-again" data-rating="again">Again <small>10 min</small></button>
          <button class="rating-button" data-rating="hard">Hard <small>1 day</small></button>
          <button class="rating-button" data-rating="good">Got it <small>1 day</small></button>
          <button class="rating-button rating-easy" data-rating="easy">Easy <small>4 days</small></button></div>
        </div><div class="feedback-message" id="card-feedback" aria-live="polite"></div>
      </section>
      <div class="review-footnote">No streak pressure: a card returns when its interval is up. Your review history is stored alongside your notes on the course server.</div>`;
    const session = { cards, cardIndex: 0, dueCount: result.dueCount, remainingIds: dueCards.map(card => card.id) };
    appView.dataset.reviewSession = JSON.stringify(session);
    showFlashcard(session);
    installRevealObserver();
  } catch (error) {
    appView.innerHTML = `<div class="error-message">${escapeHtml(error.message)}${error.message.includes("Sign in") ? ` <a href="${hrefFor("/account")}">Sign in to your account ↗</a>` : ""}</div>`;
  }
}

function showFlashcard(session) {
  const card = session.cards[session.cardIndex];
  if (!card) return;
  document.querySelector("#card-chapter").textContent = `LESSON ${String(card.chapter).padStart(2, "0")} · ${lessons[card.chapter - 1].title}`;
  document.querySelector("#card-interval").textContent = card.repetitions ? `REVIEWED ${card.repetitions}×` : "NEW CARD";
  document.querySelector("#card-front").textContent = card.front;
  document.querySelector("#card-back").textContent = card.back;
  document.querySelector("#card-back").hidden = true;
  document.querySelector("#reveal-card").hidden = false;
  document.querySelector("#card-rating").hidden = true;
  document.querySelector("#card-feedback").textContent = "";
  document.querySelector("#review-remaining").textContent = `${session.dueCount} READY TO REVIEW`;
  document.querySelector("#flashcard").classList.remove("is-revealed");
}

async function rateFlashcard(rating, button) {
  let session;
  try {
    session = JSON.parse(appView.dataset.reviewSession);
  } catch {
    return;
  }
  const card = session.cards[session.cardIndex];
  if (!card) return;
  const controls = document.querySelectorAll(".rating-button");
  controls.forEach(control => { control.disabled = true; });
  try {
    const result = await requestJson("/api/flashcards/review", {
      method: "POST",
      body: JSON.stringify({ cardId: card.id, rating })
    });
    if (session.remainingIds.includes(card.id)) session.dueCount = Math.max(0, session.dueCount - 1);
    session.cardIndex += 1;
    if (session.cardIndex >= session.cards.length) {
      document.querySelector("#flashcard").classList.add("is-revealed");
      document.querySelector("#card-front").textContent = "That's the whole deck.";
      document.querySelector("#card-back").hidden = true;
      document.querySelector("#reveal-card").hidden = true;
      document.querySelector("#card-rating").hidden = true;
      document.querySelector("#review-remaining").textContent = `${session.dueCount} CARDS TO REVIEW`;
      document.querySelector("#card-feedback").textContent = session.dueCount
        ? "That’s today’s session. A card you marked “Again” will come back in ten minutes."
        : "A clean session. Come back when you’re ready; the next intervals are already set.";
      appView.dataset.reviewSession = JSON.stringify(session);
      return;
    }
    appView.dataset.reviewSession = JSON.stringify(session);
    showFlashcard(session);
  } catch (error) {
    document.querySelector("#card-feedback").textContent = error.message;
    controls.forEach(control => { control.disabled = false; });
  }
}

function renderFocus() {
  return `<div class="route-head view-reveal"><div><span class="page-eyebrow">A QUIET PLACE TO STAY WITH IT</span><h1 class="page-title">One idea. <em>One stretch.</em></h1>
    <p class="page-intro">Put your phone aside. Pick one problem to work through, and give it a proper unhurried try.</p></div></div>
    <section class="focus-sheet view-reveal"><span class="card-eyebrow">A LITTLE ROOM TO THINK</span><div class="focus-dial"><svg class="focus-ring" viewBox="0 0 208 208" aria-hidden="true"><circle class="focus-ring-track" cx="104" cy="104" r="94"></circle><circle class="focus-ring-progress" id="focus-ring-progress" cx="104" cy="104" r="94"></circle></svg><div class="focus-clock" id="focus-clock" role="timer" aria-label="25 minute focus session">25:00</div></div>
      <p class="focus-guidance">A focus timer, not a scoreboard. Change the duration, start when you're ready, and take a break when you need one.</p>
      <div class="focus-presets" aria-label="Session length"><button class="focus-preset ${focusDuration === 25 * 60 ? "active" : ""}" data-minutes="25">25 min</button><button class="focus-preset ${focusDuration === 15 * 60 ? "active" : ""}" data-minutes="15">15 min</button><button class="focus-preset ${focusDuration === 5 * 60 ? "active" : ""}" data-minutes="5">5 min</button></div>
      <div class="focus-actions"><button class="primary-action" id="focus-start">${focusDeadline ? "Pause session" : focusPaused ? "Resume session" : "Start a session"}</button><button class="quiet-action" id="focus-reset">Start over</button></div>
      <div class="focus-bell" id="focus-message" aria-live="polite">You get to be a beginner here. Take the time you need.</div>
    </section><p class="review-footnote">Working a problem? A gentle next step is more useful than a perfect streak. Your notes and question prompts are just around the corner.</p>`;
}

function renderSearchResults(query = "") {
  const results = document.querySelector("#search-results");
  if (!results) return;
  const needle = query.trim().toLowerCase();
  const matching = lessons
      .map((lesson, index) => ({ lesson, index }))
      .filter(({ lesson }) => !needle
        || `${lesson.title} ${lesson.unit} ${lesson.subtitle} ${lesson.concepts.join(" ")} ${lesson.formula}`.toLowerCase().includes(needle))
      .slice(0, 7);
  const matchingTools = toolkits
    .map(module => module)
    .filter(module => needle && `${module.title} ${module.family} ${module.intro} ${module.formulas.map(rule => rule.join(" ")).join(" ")}`.toLowerCase().includes(needle))
    .slice(0, 4);
  const chapterRows = matching.map(({ lesson, index }) => `<button class="search-result" data-search-chapter="${index + 1}">
      <span class="search-result-number">${String(index + 1).padStart(2, "0")}</span><span class="search-result-copy"><strong>${escapeHtml(lesson.title)}</strong><small>${escapeHtml(lesson.concepts.slice(0, 3).join(" · "))}</small></span><span class="search-result-arrow">↗</span></button>`).join("");
  const toolkitRows = matchingTools.map(module => `<button class="search-result" data-search-route="/toolkit/${module.id}">
      <span class="search-result-number">⌘</span><span class="search-result-copy"><strong>${escapeHtml(module.title)}</strong><small>JEE math toolkit · ${escapeHtml(module.family.toLowerCase())}</small></span><span class="search-result-arrow">↗</span></button>`).join("");
  const shortcuts = needle ? [
    ["Calculus arcade", "/arcade"],
    ["JEE math toolkit", "/toolkit"],
    ["Practice problems", "/practice"],
      ["Flashcard review", "/flashcards"],
      ["Formula notes", "/notes"]
  ].filter(([label]) => label.toLowerCase().includes(needle)) : [];
  results.innerHTML = `${chapterRows}${toolkitRows}${!chapterRows && !toolkitRows && !shortcuts.length ? `<p class="search-empty">No lesson or tool matches that yet. Try a smaller idea, like slope, vectors, trig, or area.</p>` : ""}
      ${shortcuts.length ? `<div class="search-section-label">A FEW USEFUL PLACES</div>${shortcuts.map(([label, route]) => `<button class="search-result" data-search-route="${route}"><span class="search-result-number">↗</span><span class="search-result-copy"><strong>${label}</strong><small>Open this part of your field guide</small></span></button>`).join("")}` : ""}
      ${toolkitRows ? `<div class="search-section-label">MATH TOOLKIT</div>` : ""}
      <div class="search-section-label">${needle ? `${matching.length + matchingTools.length} MATCH${matching.length + matchingTools.length === 1 ? "" : "ES"}` : "TWENTY CHAPTERS, RIGHT HERE"}</div>`;
}

function updateFocusClock() {
  if (focusDeadline !== null) {
    focusSeconds = Math.max(0, Math.ceil((focusDeadline - Date.now()) / 1000));
    if (focusSeconds === 0) {
      finishFocus();
      return;
    }
  }
  const clock = document.querySelector("#focus-clock");
  if (!clock) {
      if (focusSeconds === 0 && focusDeadline !== null) finishFocus();
      return;
  }
  const minutes = String(Math.floor(focusSeconds / 60)).padStart(2, "0");
  const seconds = String(focusSeconds % 60).padStart(2, "0");
  clock.textContent = `${minutes}:${seconds}`;
  clock.setAttribute("aria-label", `${Math.floor(focusSeconds / 60)} minutes and ${focusSeconds % 60} seconds remaining`);
  const ring = document.querySelector("#focus-ring-progress");
  if (ring) ring.style.strokeDashoffset = String(590.619 * focusSeconds / focusDuration);
  const startButton = document.querySelector("#focus-start");
  if (startButton) startButton.textContent = focusDeadline === null
    ? focusPaused ? "Resume session" : "Start a session"
    : "Pause session";
}

function finishFocus() {
  focusDeadline = null;
  focusPaused = false;
  focusSeconds = 0;
  clearInterval(focusTimer);
  focusTimer = null;
  const message = document.querySelector("#focus-message");
  if (message) message.textContent = "That was a good stretch. Take a real break; the work will still be here.";
  updateFocusClock();
}

function startFocusTimer() {
  if (focusDeadline !== null) {
      focusSeconds = Math.max(0, Math.ceil((focusDeadline - Date.now()) / 1000));
      if (focusSeconds === 0) {
        finishFocus();
        return;
      }
      focusDeadline = null;
      focusPaused = true;
      clearInterval(focusTimer);
      focusTimer = null;
      updateFocusClock();
      return;
  }
  if (focusSeconds <= 0) focusSeconds = focusDuration;
  focusPaused = false;
  focusDeadline = Date.now() + focusSeconds * 1000;
  const message = document.querySelector("#focus-message");
  if (message) message.textContent = "This time is yours. Stay with one step, then the next.";
  updateFocusClock();
  clearInterval(focusTimer);
  focusTimer = setInterval(updateFocusClock, 500);
}

async function savePersonalNote() {
  const textarea = document.querySelector("#personal-note");
  const status = document.querySelector("#note-save-status");
  const button = document.querySelector("#save-note");
  if (!textarea || !noteDirty) return;
  const chapter = Number(document.querySelector("#note-chapter").value);
  button.disabled = true;
  status.textContent = "Saving to your course server…";
  try {
      const result = await requestJson("/api/notes", {
        method: "PUT",
        body: JSON.stringify({ chapter, note: textarea.value })
      });
      if (result.saved) noteMap.set(chapter, textarea.value);
      else noteMap.delete(chapter);
      noteDirty = false;
      status.textContent = result.saved ? `Saved privately for ${lessons[chapter - 1].title}.` : "That note is empty; its previous version was removed.";
      button.classList.add("saved");
      setTimeout(() => button.classList.remove("saved"), 800);
  } catch (error) {
      status.textContent = error.message;
  } finally {
      button.disabled = false;
  }
}

function installRevealObserver() {
  const elements = document.querySelectorAll(".view-reveal");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(element => element.classList.add("is-revealed"));
    return;
  }
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.style.animationPlayState = "running";
    });
    return;
  }
  const useAnime = typeof window.anime === "function";
  if (useAnime) elements.forEach(element => element.classList.add("anime-ready"));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (useAnime) {
          window.anime({
            targets: entry.target,
            opacity: [0, 1],
            translateY: [11, 0],
            duration: 440,
            easing: "easeOutQuad",
            complete: () => entry.target.classList.add("is-revealed")
          });
        } else {
          entry.target.style.animationPlayState = "running";
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04 });
  elements.forEach(element => observer.observe(element));
}

function createGrid(width, height, xScale, yScale, xStart, xEnd, xStep) {
  const lines = [];
  for (let x = xStart; x <= xEnd; x += xStep) {
    const cx = xScale(x);
    lines.push(`<line class="graph-grid" x1="${cx}" y1="0" x2="${cx}" y2="${height}"></line>`);
    if (x !== 0) lines.push(`<text x="${cx}" y="${height - 7}" text-anchor="middle">${x}</text>`);
  }
  const yAxis = yScale(0);
  const xAxis = xScale(0);
  lines.push(`<line class="graph-axis" x1="${xAxis}" y1="0" x2="${xAxis}" y2="${height}"></line>`);
  lines.push(`<line class="graph-axis" x1="0" y1="${yAxis}" x2="${width}" y2="${yAxis}"></line>`);
  return lines.join("");
}

function drawTangent() {
  const graph = document.querySelector("#tangent-graph");
  if (!graph) return;
  const width = 600;
  const height = 220;
  const xScale = x => (x + 5) / 10 * width;
  const yScale = y => (6 - y) / 7 * height;
  const position = Number(document.querySelector("#tangent-slider").value);
  const fn = x => x * x / 5;
  const slope = 2 * position / 5;
  const tangent = x => fn(position) + slope * (x - position);
  const path = [];
  for (let index = 0; index <= 100; index++) {
    const x = -5 + index / 10;
    path.push(`${index ? "L" : "M"}${xScale(x).toFixed(1)},${yScale(fn(x)).toFixed(1)}`);
  }
  graph.innerHTML = `${createGrid(width, height, xScale, yScale, -5, 5, 1)}
    <path class="graph-curve" d="${path.join(" ")}"></path>
    <line class="graph-tangent" x1="${xScale(-5)}" y1="${yScale(tangent(-5))}" x2="${xScale(5)}" y2="${yScale(tangent(5))}"></line>
    <circle class="graph-point" cx="${xScale(position)}" cy="${yScale(fn(position))}" r="5"><title>Point (${position.toFixed(1)}, ${fn(position).toFixed(2)})</title></circle>
    <text x="13" y="16">y</text><text x="579" y="208">x</text>`;
  document.querySelector("#tangent-output").textContent = `x = ${position.toFixed(1)}`;
  document.querySelector("#tangent-reading").innerHTML = `at x = <strong>${position.toFixed(1)}</strong> &nbsp; f(x) = <strong>${fn(position).toFixed(2)}</strong> &nbsp; f′(x) = <strong>${slope.toFixed(2)}</strong>`;
}

function drawIntegral() {
  const graph = document.querySelector("#integral-graph");
  if (!graph) return;
  const width = 600;
  const height = 220;
  const xScale = x => x / 4 * width;
  const yScale = y => (4 - y) / 4 * height;
  const amount = Number(document.querySelector("#integral-slider").value);
  const step = 4 / amount;
  let sum = 0;
  const shapes = [];
  for (let index = 0; index < amount; index++) {
    const x = index * step;
    const value = x * x / 4;
    sum += value * step;
    const top = yScale(value);
    const left = xScale(x);
    shapes.push(`<rect class="graph-rect" x="${left}" y="${top}" width="${xScale(step)}" height="${yScale(0) - top}"></rect>`);
  }
  const path = [];
  for (let index = 0; index <= 100; index++) {
    const x = index / 25;
    path.push(`${index ? "L" : "M"}${xScale(x).toFixed(1)},${yScale(x * x / 4).toFixed(1)}`);
  }
  const areaPath = `M${xScale(0)},${yScale(0)} ${path.slice(1).join(" ")} L${xScale(4)},${yScale(0)} Z`;
  graph.innerHTML = `${createGrid(width, height, xScale, yScale, 0, 4, 1)}
    <path class="graph-area" d="${areaPath}"></path>${shapes.join("")}<path class="graph-curve" d="${path.join(" ")}"></path>
    <text x="10" y="15">f(x)</text><text x="581" y="208">x</text>`;
  document.querySelector("#integral-output").textContent = `${amount} rectangles`;
  document.querySelector("#integral-reading").innerHTML = `rectangle estimate ≈ <strong>${sum.toFixed(3)}</strong> &nbsp; · &nbsp; exact area = <strong>5.333</strong>`;
}

function setupSimulation() {
  const tangentSlider = document.querySelector("#tangent-slider");
  const integralSlider = document.querySelector("#integral-slider");
  if (tangentSlider) {
    drawTangent();
    tangentSlider.addEventListener("input", drawTangent);
  }
  if (integralSlider) {
    drawIntegral();
    integralSlider.addEventListener("input", drawIntegral);
  }
}

function addTutorMessage(text, isUser) {
  const line = document.createElement("div");
  line.className = `chat-line ${isUser ? "user-message" : "tutor-message"}`;
  if (!isUser) {
    const avatar = document.createElement("span");
    avatar.className = "chat-avatar";
    avatar.textContent = "f.";
    line.append(avatar);
  }
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  line.append(paragraph);
  chatMessages.append(line);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function askTutor(message) {
  if (!message.trim()) return;
  addTutorMessage(message, true);
  const context = lessons[currentChapter - 1];
  chatInput.value = "";
  const button = document.querySelector("#chat-form button");
  button.disabled = true;
  try {
    const result = await requestJson("/api/tutor", {
      method: "POST",
      body: JSON.stringify({
        message: message.trim(),
        chapter: { number: currentChapter, concept: context.title, plain: context.plain }
      })
    });
    addTutorMessage(result.reply, false);
  } catch (error) {
    addTutorMessage(`${error.message} Try again once the server is available.`, false);
  } finally {
    button.disabled = false;
  }
}

async function submitChallenge(event) {
  event.preventDefault();
  if (!serverAvailable) {
    setFeedback("The course server is offline. Your answer cannot be checked yet.", "error");
    return;
  }
  const answer = document.querySelector("#answer-input").value.trim();
  if (!answer) {
    setFeedback("Write a number or a short answer first.", "error");
    return;
  }
  const button = document.querySelector("#challenge-form button");
  button.disabled = true;
  setFeedback("Checking your working…", "");
  try {
    const result = await requestJson("/api/attempt", {
      method: "POST",
      body: JSON.stringify({ challengeId: currentChallenge.id, answer })
    });
    if (result.correct) {
      const solved = new Set(solvedChallenges());
      solved.add(currentChallenge.id);
      profile = { ...profile, score: result.score, solved: [...solved] };
      setFeedback(result.alreadySolved ? "Already cleared. Come back to this one as a no-pressure rematch." : "Stage cleared. 25 XP added to your server-backed campaign.", "success");
      document.querySelector("#score-value").textContent = result.score;
      document.querySelector("#solved-value").textContent = result.solved;
      const rankSummary = document.querySelector("#rank-summary");
      if (rankSummary) rankSummary.innerHTML = rankProgress(result.score, true);
      refreshPracticeCounts();
      const item = document.querySelector(`[data-challenge="${currentChallenge.id}"]`);
      if (item) {
        item.classList.add("done");
        item.classList.remove("active");
        item.disabled = true;
        item.querySelector(".challenge-dot").textContent = "✓";
      }
    } else {
      setFeedback(`${result.message} Here's a hint: ${lessons[currentChallenge.chapter - 1].coachingQuestion}`, "error");
    }
  } catch (error) {
    setFeedback(error.message, "error");
    if (error.message.includes("Sign in")) {
      const link = document.createElement("a");
      link.href = hrefFor("/account");
      link.textContent = " Sign in to save your work.";
      document.querySelector("#challenge-feedback").append(link);
    }
  } finally {
    button.disabled = false;
  }
}

function refreshPracticeCounts() {
  const count = solvedChallenges().length;
  const percent = Math.round(count / 20 * 100);
  const countText = `${count} / 20 · ${percent}%`;
  const label = document.querySelector("#puzzle-progress-label");
  const bar = document.querySelector("#puzzle-progress-bar");
  if (label) label.textContent = countText;
  if (bar) bar.style.width = `${percent}%`;
}

function setFeedback(message, type) {
  const element = document.querySelector("#challenge-feedback");
  element.textContent = message;
  element.className = `feedback-message${type ? ` ${type}` : ""}`;
}

async function markLessonRead(number, button) {
  if (!serverAvailable) {
    showLessonNotice("The server is offline, so this lesson cannot be added to your account yet.", false);
    return;
  }
  button.disabled = true;
  try {
    const result = await requestJson("/api/lesson", {
      method: "POST",
      body: JSON.stringify({ chapter: number })
    });
    const read = new Set(markedLessons());
    read.add(number);
    profile = { ...profile, score: result.score, lessons: [...read] };
    const banner = document.querySelector("#lesson-complete-banner");
    banner.hidden = false;
    banner.querySelector("strong").textContent = result.alreadyRead
      ? "Already in your server notes."
      : "Lesson logged on your server.";
    banner.querySelector(".mastery-tag").textContent = result.alreadyRead ? "ALREADY COUNTED" : "+5 XP";
    button.textContent = "Already in my notes ✓";
    button.className = "quiet-action";
    button.disabled = false;
    renderChapterNavigation(number);
    const rankSummary = document.querySelector("#rank-summary");
    if (rankSummary) rankSummary.innerHTML = rankProgress(result.score, true);
    document.querySelector(".course-progress .progress-label span:last-child").textContent = `${read.size} / 20 STAGES CLEARED`;
    document.querySelector(".course-progress .progress-fill").style.width = `${Math.round(read.size / 20 * 100)}%`;
  } catch (error) {
    showLessonNotice(error.message, false);
    if (error.message.includes("Sign in")) {
      const link = document.createElement("a");
      link.href = hrefFor("/account");
      link.textContent = " Create your free account to keep progress.";
      document.querySelector("#lesson-feedback").append(link);
    }
    button.disabled = false;
  }
}

function showLessonNotice(text, success) {
  let notice = document.querySelector("#lesson-feedback");
  if (!notice) {
    notice = document.createElement("p");
    notice.id = "lesson-feedback";
    notice.className = "feedback-message";
    document.querySelector(".lesson-actions").prepend(notice);
  }
  notice.textContent = text;
  notice.classList.toggle("success", success);
  notice.classList.toggle("error", !success);
}

async function renderRoute() {
  const route = location.hash.slice(1) || "/";
  const [pathname, query = ""] = route.split("?", 2);
  if (noteDirty && lastRoute === "/notes" && route !== "/notes"
    && !window.confirm("You have unsaved study notes. Leave without saving them?")) {
    location.hash = lastRoute;
    return;
  }
  lastRoute = route;
  if (route !== "/notes") noteDirty = false;
  sidebar.classList.remove("open");
  mobileScrim.classList.remove("visible");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  const chapterMatch = pathname.match(/^\/chapter\/(\d+)$/);
  if (chapterMatch) {
    currentChapter = Math.max(1, Math.min(lessons.length, Number(chapterMatch[1])));
    const chapter = lessons[currentChapter - 1];
    updateTopbar(`Lesson ${String(currentChapter).padStart(2, "0")} · ${chapter.title}`);
    renderChapterNavigation(currentChapter);
    appView.innerHTML = renderChapter(currentChapter);
    setupSimulation();
    installRevealObserver();
    return;
  }
  renderChapterNavigation();
  const toolkitMatch = pathname.match(/^\/toolkit\/([a-z0-9-]+)$/);
  if (pathname === "/toolkit") {
    updateTopbar("JEE math toolkit");
    appView.innerHTML = renderToolkitHub();
    installRevealObserver();
  } else if (toolkitMatch) {
    const module = toolkits.find(item => item.id === toolkitMatch[1]);
    if (module) {
      updateTopbar(module.title);
      appView.innerHTML = renderToolkitModule(module);
      updateToolkitLab(module.id);
      installRevealObserver();
    } else {
      updateTopbar("Training room not found");
      appView.innerHTML = `<section class="toolkit-explainer"><span class="page-eyebrow">NO ROOM AT THIS ADDRESS</span><h1 class="page-title">That training room <em>isn't here.</em></h1><p class="page-intro">Pick a room from the JEE math toolkit and carry on from there.</p><a class="primary-action" href="${hrefFor("/toolkit")}">Browse all training rooms →</a></section>`;
    }
  } else if (pathname === "/physics") {
    updateTopbar("Physics lab");
    appView.innerHTML = `<section class="physics-page view-reveal">
      <header class="physics-feature-header">
        <div class="physics-feature-title">
          <span class="physics-feature-mark" aria-hidden="true">φ</span>
          <div>
            <span class="page-eyebrow">CONNECTED SCIENCE LAB · 14 INTERACTIVE MODELS</span>
            <h1>Physics<span>Lab</span></h1>
          </div>
        </div>
        <div class="physics-feature-actions">
          <a class="physics-header-link" href="${hrefFor("/toolkit/trigonometry")}">Trigonometry <span>↗</span></a>
          <a class="physics-header-link" href="${hrefFor("/chapter/5")}">Derivatives <span>↗</span></a>
        </div>
      </header>
      <div class="physics-page-heading">
        <div>
          <span class="physics-section-label">PREDICT · CHANGE · TEST</span>
          <h2>Physics, <em>made visible.</em></h2>
          <p class="physics-page-intro">Change the variables and watch the equations become motion, light, sound, and force.</p>
        </div>
        <span class="physics-count-stamp" aria-label="14 interactive labs">14<small>LABS</small></span>
      </div>
      <div class="physics-connections" aria-label="Connected CALCulator rooms">
        <a href="${hrefFor("/chapter/5")}"><span>CALCULUS</span><strong>Derivatives</strong><small>Rates of change</small></a>
        <a href="${hrefFor("/toolkit/functions")}"><span>MATH TOOLKIT</span><strong>Functions</strong><small>Model relationships</small></a>
        <a href="${hrefFor("/toolkit/trigonometry")}"><span>MATH TOOLKIT</span><strong>Trigonometry</strong><small>Angles and cycles</small></a>
      </div>
      <div class="connected-site-grid" aria-label="Connected learning websites">
        <article><span>CONNECTED SITE · TRIGONOMETRY</span><strong>Explore 50+ trigonometry lessons and tools.</strong><a class="quiet-action" href="${hrefFor("/trigonometry-platform")}">Open Trigonometry platform ↗</a></article>
        <article><span>CONNECTED SITE · STUDY SHELF</span><strong>Keep the linked study project close to your campaign.</strong><a class="quiet-action" href="${hrefFor("/study-shelf")}">Open Study Shelf ↗</a></article>
      </div>
      <iframe class="physics-frame" src="/physics/index.html" title="PhysicsLab interactive simulations" loading="eager"></iframe>
    </section>`;
    installRevealObserver();
  } else if (pathname === "/trigonometry-platform") {
    updateTopbar("Trigonometry platform");
    appView.innerHTML = `<section class="external-page view-reveal">
      <header class="external-feature-header">
        <div><span class="page-eyebrow">CONNECTED EXTERNAL PLATFORM</span><h1>Trigonometry<span>.</span></h1></div>
        <a class="primary-action" href="https://trigo-aarush.netlify.app/trigo.dpsgv/" target="_blank" rel="noopener noreferrer">Open in a new tab ↗</a>
      </header>
      <div class="external-frame-shell">
        <iframe class="external-frame" src="https://trigo-aarush.netlify.app/trigo.dpsgv/" title="Trigonometry learning platform" loading="eager"></iframe>
        <a class="external-fallback" href="https://trigo-aarush.netlify.app/trigo.dpsgv/" target="_blank" rel="noopener noreferrer">If the frame is blocked, open Trigonometry here <span>↗</span></a>
      </div>
    </section>`;
    installRevealObserver();
  } else if (pathname === "/study-shelf") {
    updateTopbar("Study Shelf");
    appView.innerHTML = `<section class="external-page view-reveal">
      <header class="external-feature-header">
        <div><span class="page-eyebrow">CONNECTED STUDY PLATFORM</span><h1>Study<span>Shelf</span></h1></div>
        <a class="primary-action" href="https://tanush-saha.github.io/project-gamma/" target="_blank" rel="noopener noreferrer">Open in a new tab ↗</a>
      </header>
      <div class="external-frame-shell">
        <iframe class="external-frame" src="https://tanush-saha.github.io/project-gamma/" title="Study Shelf project" loading="eager"></iframe>
        <a class="external-fallback" href="https://tanush-saha.github.io/project-gamma/" target="_blank" rel="noopener noreferrer">If the frame is blocked, open Study Shelf here <span>↗</span></a>
      </div>
    </section>`;
    installRevealObserver();
  } else if (pathname === "/arcade") {
    updateTopbar("Calculus arcade");
    await renderArcade();
  } else if (pathname === "/practice") {
    const selectedChapter = new URLSearchParams(query).get("chapter") || "";
    updateTopbar(selectedChapter ? `Stage ${selectedChapter} challenge` : "Challenge run");
    await renderPractice(selectedChapter);
  } else if (pathname === "/flashcards") {
    updateTopbar("Flashcard review");
    await renderFlashcards();
  } else if (pathname === "/focus") {
    updateTopbar("Focus room");
    appView.innerHTML = renderFocus();
    updateFocusClock();
    installRevealObserver();
  } else if (pathname === "/leaderboard") {
    updateTopbar("Shared leaderboard");
    await renderRankings();
  } else if (pathname === "/account") {
    updateTopbar(learnerId ? "Your learner account" : "Sign in or join");
    appView.innerHTML = renderAccount();
    installRevealObserver();
  } else if (pathname === "/notes") {
    updateTopbar("Formula notebook");
    appView.innerHTML = await renderNotes();
    installRevealObserver();
  } else if (pathname === "/resources") {
    updateTopbar("Video library & references");
    appView.innerHTML = renderResources();
    installRevealObserver();
  } else {
    currentChapter = firstIncompleteChapter();
    updateTopbar("Start here");
    appView.innerHTML = renderHome();
    installRevealObserver();
  }
}

function setupParallax() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let scheduled = false;
  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      const hero = document.querySelector(".home-hero");
      if (hero) hero.style.setProperty("--scroll-parallax", `${Math.min(window.scrollY * 0.035, 23)}px`);
      document.querySelectorAll(".toolkit-parallax [data-depth]").forEach(element => {
        const depth = Number(element.dataset.depth);
        element.style.transform = `translate3d(0, ${Math.min(48, Math.round(window.scrollY * depth))}px, 0)`;
      });
      scheduled = false;
    });
  }, { passive: true });
}

document.querySelector("#course-search").addEventListener("input", event => {
  renderSearchResults(event.target.value);
});

document.querySelector("#search-open").addEventListener("click", () => {
  const dialog = document.querySelector("#search-dialog");
  dialog.showModal();
  renderSearchResults("");
  document.querySelector("#course-search").focus();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const dialog = document.querySelector("#search-dialog");
    if (dialog.open) dialog.close();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#search-dialog").showModal();
    renderSearchResults("");
    document.querySelector("#course-search").focus();
  }
});

document.addEventListener("change", event => {
  if (event.target.id !== "note-chapter") return;
  const textarea = document.querySelector("#personal-note");
  const previousChapter = Number(event.target.dataset.previous || 1);
  if (noteDirty && !window.confirm("This chapter's note has not been saved. Switch chapters and discard the edit?")) {
    event.target.value = String(previousChapter);
    return;
  }
  event.target.dataset.previous = event.target.value;
  noteDirty = false;
  textarea.value = noteMap.get(Number(event.target.value)) || "";
  document.querySelector("#note-save-status").textContent = noteMap.has(Number(event.target.value))
    ? "This note is saved privately on the course server."
    : "A fresh page for your thoughts.";
});

document.addEventListener("submit", async event => {
  if (event.target.id === "toolkit-check") {
    checkToolkitAnswer(event);
  } else if (event.target.id === "account-form") {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector("#account-submit");
    const feedback = document.querySelector("#account-feedback");
    const username = form.elements.username.value.trim();
    const password = form.elements.password.value;
    const name = form.elements.name ? form.elements.name.value.trim() : username;
    submitButton.disabled = true;
    feedback.textContent = accountMode === "register" ? "Making your notebook…" : "Checking your sign-in…";
    try {
      const result = await requestJson(`/api/auth/${accountMode}`, {
        method: "POST",
        body: JSON.stringify({ username, password, name })
      });
      learnerId = result.user.id;
      learnerName = result.user.name;
      profile = result.user;
      feedback.textContent = "";
      updateIdentityMark();
      renderChapterNavigation();
      location.hash = "/";
    } catch (error) {
      feedback.textContent = error.message;
      submitButton.disabled = false;
    }
  } else if (event.target.id === "profile-form") {
    event.preventDefault();
    const button = event.target.querySelector("button");
    const feedback = document.querySelector("#account-feedback");
    button.disabled = true;
    try {
      const result = await requestJson("/api/account/profile", {
        method: "PATCH",
        body: JSON.stringify({ name: document.querySelector("#profile-name").value.trim() })
      });
      learnerName = result.user.name;
      profile = result.user;
      updateIdentityMark();
      appView.innerHTML = renderAccount();
      installRevealObserver();
    } catch (error) {
      feedback.textContent = error.message;
      button.disabled = false;
    }
  }
});

document.addEventListener("input", event => {
  if (event.target.matches("[data-toolkit-control]")) {
    const page = event.target.closest(".toolkit-page");
    if (page) updateToolkitLab(page.dataset.toolkitId);
    return;
  }
  if (event.target.id !== "personal-note") return;
  noteDirty = true;
  document.querySelector("#note-save-status").textContent = `${event.target.value.length} / 5,000 characters · Not saved yet`;
  document.querySelector("#save-note").disabled = false;
});

document.addEventListener("click", event => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) location.hash = routeButton.dataset.route;
  const searchChapter = event.target.closest("[data-search-chapter]");
  if (searchChapter) {
    document.querySelector("#search-dialog").close();
    location.hash = chapterPath(Number(searchChapter.dataset.searchChapter));
  }
  const searchRoute = event.target.closest("[data-search-route]");
  if (searchRoute) {
    document.querySelector("#search-dialog").close();
    location.hash = searchRoute.dataset.searchRoute;
  }
  const questionButton = event.target.closest("[data-question]");
  if (questionButton) {
    chatInput.value = questionButton.dataset.question;
    askTutor(chatInput.value);
  }
  const challengeButton = event.target.closest("[data-challenge]");
  if (challengeButton && !challengeButton.disabled) {
    const match = challengeList.find(item => item.id === challengeButton.dataset.challenge);
    if (match) {
      document.querySelectorAll(".challenge-item").forEach(item => item.classList.remove("active"));
      challengeButton.classList.add("active");
      fillChallenge(match);
      document.querySelector("#challenge-prompt").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
  const markButton = event.target.closest("#mark-lesson");
  if (markButton && !markButton.disabled) markLessonRead(Number(markButton.dataset.chapter), markButton);
  if (event.target.closest("#print-notes")) window.print();
  if (event.target.closest("#toolkit-log-clear")) {
    const page = document.querySelector(".toolkit-page");
    if (page) completeToolkit(page.dataset.toolkitId);
  }
  if (event.target.closest("#save-note")) savePersonalNote();
  if (event.target.closest("#reveal-card")) {
    document.querySelector("#flashcard").classList.add("is-revealed");
    document.querySelector("#card-back").hidden = false;
    document.querySelector("#reveal-card").hidden = true;
    document.querySelector("#card-rating").hidden = false;
  }
  const rating = event.target.closest("[data-rating]");
  if (rating && !rating.disabled) rateFlashcard(rating.dataset.rating, rating);
  const preset = event.target.closest("[data-minutes]");
  if (preset && focusDeadline === null) {
    focusDuration = Number(preset.dataset.minutes) * 60;
    focusSeconds = focusDuration;
    focusPaused = false;
    document.querySelectorAll(".focus-preset").forEach(button => button.classList.toggle("active", button === preset));
    document.querySelector("#focus-message").textContent = "You get to be a beginner here. Take the time you need.";
    updateFocusClock();
  }
  if (event.target.closest("#focus-start")) startFocusTimer();
  if (event.target.closest("#focus-reset")) {
    clearInterval(focusTimer);
    focusTimer = null;
    focusDeadline = null;
    focusPaused = false;
    focusSeconds = focusDuration;
    document.querySelector("#focus-message").textContent = "Fresh start. One problem is plenty.";
    updateFocusClock();
  }
  if (event.target.closest("#account-switch")) {
    accountMode = accountMode === "register" ? "login" : "register";
    appView.innerHTML = renderAccount();
    installRevealObserver();
  }
  if (event.target.closest("#sign-out")) {
    requestJson("/api/auth/logout", { method: "POST" }).then(() => {
      learnerId = "";
      learnerName = "";
      profile = { score: 0, solved: [], lessons: [], toolkits: [], physics: {} };
      noteMap = new Map();
      updateIdentityMark();
      renderChapterNavigation();
      location.hash = "/";
    }).catch(error => {
      document.querySelector("#account-feedback").textContent = error.message;
    });
  }
  const menuButton = event.target.closest("#menu-toggle");
  if (menuButton) {
    const open = sidebar.classList.toggle("open");
    mobileScrim.classList.toggle("visible", open);
    menuButton.setAttribute("aria-expanded", String(open));
  }
  if (event.target.closest("#mobile-scrim")) {
    sidebar.classList.remove("open");
    mobileScrim.classList.remove("visible");
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  }
  if (event.target.closest("#avatar-button")) {
    location.hash = "/account";
  }
});

document.querySelector("#chat-form").addEventListener("submit", event => {
  event.preventDefault();
  askTutor(chatInput.value);
});

window.addEventListener("hashchange", () => {
  renderRoute();
  window.scrollTo({ top: 0 });
});

async function start() {
  renderChapterNavigation();
  setupParallax();
  try {
    const health = await requestJson("/api/health");
    markServerStatus(true, "Server online");
    updateTutorMode(health.aiAvailable);
    await loadProfile();
  } catch (error) {
    markServerStatus(false, "Server offline");
    updateTutorMode(false);
    addTutorMessage(error.message, false);
  }
  await renderRoute();
}

start();
