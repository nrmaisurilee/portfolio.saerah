// page.js
// Each function returns the HTML for one part of the page.

function rows(list) {
  return `<dl class="rows">${list.map(([left, title, text]) => `<div><dt>${left}</dt><dd><b>${title}</b>${text}</dd></div>`).join("")}</dl>`;
}

function heroPart() {
  return `
  <header class="hero">
    <nav aria-label="Main"><a href="#it">IT</a><a href="#education">Education</a><a href="#psychology">Psychology</a><a href="#contact">Contact</a></nav>
    <canvas id="stage" role="img" aria-label="A robot teacher in a graduation cap. Wipe across it to see a brain and wires inside."></canvas>
    <div class="band">
      <h1>Nur Maisarah Roszali</h1>
      <div>
        <p>Engineering technologist and educator, working where IT meets how people learn.</p>
        <button type="button" class="btn dark" id="lookInside" aria-pressed="false">Look inside</button>
      </div>
    </div>
  </header>`;
}

function statementPart() {
  return `
  <section class="statement" id="statement">
    <p>${statement.split(" ").map((word) => `<span>${word}</span>`).join(" ")}</p>
  </section>`;
}

function itPart() {
  return `
  <section class="part blue" id="it">
    <div class="intro">
      <h2>One family, one record.</h2>
      <p class="lead">NGO-IMS is my master’s project for Roots of Borneo in Sandakan, Sabah. Try to register Rahman twice.</p>
    </div>
    <div class="app">
      <aside>
        <b>Roots of Borneo</b>
        <button type="button" id="tabHouseholds" aria-pressed="true">Households</button>
        <button type="button" id="tabDashboard" aria-pressed="false">Dashboard</button>
        <button type="button" class="net" id="netButton">Online</button>
      </aside>
      <main>
        <div id="householdView">
          <h3>Households</h3>
          <form class="add" id="familyForm">
            <label>Head of household<input id="familyName" autocomplete="off" maxlength="40" value="Rahman b. Ali"></label>
            <label>Village<select id="familyVillage">${villages.map((v) => `<option>${v}</option>`).join("")}</select></label>
            <button class="go" type="submit">Add</button>
          </form>
          <div id="warning" hidden>
            <span id="warningText"></span>
            <span>
              <button class="lt" type="button" id="sameButton">Same family</button>
              <button class="lt" type="button" id="addAnywayButton">Add anyway</button>
            </span>
          </div>
          <p id="message" role="status"></p>
          <ul id="familyList"></ul>
        </div>
        <div id="dashboardView" hidden>
          <h3 style="margin-bottom:16px">Dashboard</h3>
          <img src="dashboard.png" width="1040" height="640" alt="Dashboard design with family totals, upcoming programmes and participants per programme">
        </div>
      </main>
    </div>
    <p class="small">A small sample with made-up families. The dashboard is my Figma design with sample figures.</p>
    <div class="facts">
      <div><h3>14 tables</h3><p>Designed after interviewing the NGO’s staff with my teammate.</p></div>
      <div><h3>Four user roles</h3><p>Built in Laravel, so people see only what they need.</p></div>
      <div><h3>Works without signal</h3><p>Designed to run from one laptop. Tap Online to test it.</p></div>
    </div>
  </section>`;
}

function educationPart() {
  return `
  <section class="part" id="education">
    <div class="intro">
      <h2>Start with something they know.</h2>
      <p class="lead">I teach 15 students and around 12 adults at Lumina AI in Ipoh. This is how an 8-year-old meets a list.</p>
    </div>
    <div class="two">
      <div class="panel">
        <h3>Sample lesson</h3>
        <output id="question"></output>
        <div class="box" id="lunchbox"></div>
      </div>
      <dl class="rows">${programmes.map((p) => `<div><dt><b>${p.name}</b>${p.who}</dt><dd>${p.how}</dd></div>`).join("")}</dl>
    </div>
  </section>`;
}

function psychologyPart() {
  return `
  <section class="part blue" id="psychology">
    <div class="intro">
      <h2>Same letters, better memory.</h2>
      <p class="lead">Psychology is a personal interest. I learned a lot about it while working at QC Group, and it shapes how I teach. Try this two-round experiment to see why I break big topics into small groups.</p>
    </div>
    <div class="panel lab">
      <div>
        <h3 id="roundTitle">Round 1</h3>
        <p id="cardText" aria-live="off"></p>
        <div id="timer"><i></i></div>
        <button class="btn dark" type="button" id="showCard">Show for 4 seconds</button>
        <form id="recall" hidden>
          <label for="typed">Type what you remember</label>
          <input id="typed" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="30">
          <button class="btn dark" type="submit">Check</button>
        </form>
      </div>
      <div>
        <h3>Your memory</h3>
        <div class="bar"><p><span>All together</span><span id="score0">–</span></p><div><i id="bar0"></i></div></div>
        <div class="bar"><p><span>In four groups</span><span id="score1">–</span></p><div><i id="bar1"></i></div></div>
        <p id="result" aria-live="polite">Your score stays on this page.</p>
      </div>
    </div>
    <p class="small">My research group at UPSI is also planning a study on how teachers and students experience generative AI in ICT lessons.</p>
  </section>`;
}

function roadPart() {
  return `
  <section class="road" id="road">
    <div class="view">
      <h2>The road so far</h2>
      <div class="track" id="track">
        ${jobs.map((job) => `
        <article>
          <b class="year">${job.year}</b>
          <h3>${job.title}</h3>
          <p class="place">${job.place}</p>
          <p>${job.text}</p>
        </article>`).join("")}
        <article class="next">
          <b class="year">Next?</b>
          <h3>Maybe your team</h3>
          <p><a href="#contact">Say hello</a></p>
        </article>
      </div>
      <div class="line" aria-hidden="true">${carDrawing()}</div>
    </div>
  </section>`;
}

// The little robot that drives along the road
function carDrawing() {
  return `
  <svg id="car" viewBox="0 0 120 110" width="120" height="110">
    <path d="M60 22V10" stroke="#fff" stroke-width="4"/><circle cx="60" cy="8" r="6" fill="#ffc83d"/>
    <rect x="30" y="20" width="60" height="42" rx="14" fill="#fff"/>
    <rect x="37" y="28" width="46" height="26" rx="9" fill="#12304a"/>
    <circle cx="54" cy="41" r="5" fill="#8fdcff"/><circle cx="72" cy="41" r="5" fill="#8fdcff"/>
    <rect x="12" y="62" width="96" height="26" rx="12" fill="#5fb8ee"/>
    ${[34, 86].map((x) => `<g class="wheel"><circle cx="${x}" cy="92" r="16" fill="#fff"/><circle cx="${x}" cy="92" r="7" fill="#12304a"/><path d="M${x} 78v28M${x - 14} 92h28" stroke="#a6dafa" stroke-width="3"/></g>`).join("")}
  </svg>`;
}

function backgroundPart() {
  return `
  <section class="part" id="background">
    <div class="two">
      <div class="intro"><h2>Education and credentials</h2></div>
      ${rows(credentials)}
    </div>
    <ul class="tools">${tools.map((tool) => `<li>${tool}</li>`).join("")}</ul>
  </section>`;
}

function contactPart() {
  return `
  <footer class="part end" id="contact">
    <h2>Let’s work together.</h2>
    <a class="mail" href="mailto:${email}">${email}</a>
    <button class="btn" type="button" id="copyButton">Copy email</button>
  </footer>`;
}

function buildPage() {
  document.getElementById("app").innerHTML =
    heroPart() + statementPart() + itPart() + educationPart() + psychologyPart() + roadPart() + backgroundPart() + contactPart();
}
