// page.js
// Each function returns the HTML for one part of the page.

function rows(list) {
  return `<dl class="rows">${list.map(([left, title, text]) => `<div><dt>${left}</dt><dd><b>${title}</b>${text}</dd></div>`).join("")}</dl>`;
}

function storyPart() {
  return `
  <nav class="menu" aria-label="Main">
    ${chapters.slice(1).map((c, i) => `<button type="button" data-go="${i + 1}">${["IT", "Education", "Psychology"][i]}</button>`).join("")}
    <a href="#contact">Contact</a>
  </nav>
  <header class="story" id="story">
    <div class="screen">
      <canvas id="stage" role="img" aria-label="A paper collage with a printed photo of Maisarah, wearing glasses, a pink headscarf and a navy blazer."></canvas>
      ${chapters.map((c, i) => `
      <div class="chapter" ${c.id ? `id="${c.id}"` : ""}>
        ${i === 0 ? `<h1>${c.title}</h1>` : `<h2>${c.title}</h2>`}
        <p>${c.text}</p>
        ${c.button ? `<button type="button" class="btn" data-open="${c.opens}">${c.button}</button>` : `<span class="hint">${c.hint}</span>`}
      </div>`).join("")}
      <div class="dots" aria-hidden="true">${chapters.map(() => "<i></i>").join("")}</div>
    </div>
  </header>
  <button type="button" class="motion" id="motionButton" hidden>Turn on animation</button>`;
}

// A box that opens over the page
function box(id, label, content) {
  return `<dialog id="${id}" aria-label="${label}"><button type="button" class="close" data-close>Close</button>${content}</dialog>`;
}

function itPart() {
  return `
  <section class="part blue">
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
      <div><h3>Four user roles</h3><p>Being built in Laravel, so people see only what they need.</p></div>
      <div><h3>Works without signal</h3><p>Designed to run from one laptop. Tap Online to test it.</p></div>
    </div>
  </section>`;
}

function educationPart() {
  return `
  <section class="part">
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
  <section class="part blue">
    <div class="intro">
      <h2>Same letters, better memory.</h2>
      <p class="lead">Two short rounds. See why I break big topics into small groups.</p>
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
    <p class="small">My research group at UPSI is also studying the strategies IT students use when they learn with generative AI.</p>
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
      <div class="line"><img id="walker" src="color.webp" width="920" height="918" alt="Maisarah moving along the road"></div>
    </div>
  </section>`;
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
    <img class="me" src="color.webp" width="920" height="918" alt="">
    <h2>Let’s work together.</h2>
    <a class="mail" href="mailto:${email}">${email}</a>
    <button class="btn" type="button" id="copyButton">Copy email</button>
  </footer>`;
}

function buildPage() {
  document.getElementById("app").innerHTML =
    storyPart() + roadPart() + backgroundPart() + contactPart() +
    box("systemBox", "NGO-IMS sample", itPart()) +
    box("lessonBox", "Sample lesson", educationPart()) +
    box("memoryBox", "Memory experiment", psychologyPart());
}
