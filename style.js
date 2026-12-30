// style.js
// Colours are at the top. Sky blue, white and dark navy.

const css = `
:root {
  --navy: #0b2236;
  --grey: #51687a;
  --sky: #a6dafa;
  --pale: #eaf6fe;
  --blue: #0a6fb3;
  --line: #d3e4f0;
}
[hidden] { display: none !important; }
* { box-sizing: border-box; min-width: 0; }
html { scroll-behavior: smooth; }
body { margin: 0; background: #fff; color: var(--navy); font: 18px/1.55 "Albert Sans", system-ui, sans-serif; overflow-x: clip; }
h1, h2, h3, p { margin: 0; }
h1, h2 { font-weight: 700; letter-spacing: -0.04em; line-height: 1; text-wrap: balance; }
h1 { font-size: clamp(46px, 6.6vw, 92px); }
h2 { font-size: clamp(38px, 5.4vw, 68px); }
h3 { font-size: 22px; line-height: 1.25; letter-spacing: -0.015em; }
a { color: var(--blue); text-underline-offset: 3px; }
img { display: block; width: 100%; height: auto; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 3px solid var(--blue); outline-offset: 3px; }

.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 0 24px; border: 0; border-radius: 30px; background: #fff; color: var(--navy); font-weight: 600; text-decoration: none; transition: transform 0.15s; }
.btn:hover { transform: translateY(-2px); }
.btn.dark { background: var(--navy); color: #fff; }
.btn.light { background: var(--pale); }
.lead { font-size: clamp(20px, 2vw, 24px); line-height: 1.4; color: var(--grey); max-width: 32em; }

/* first screen */
.hero { position: relative; height: 100vh; height: 100svh; min-height: 600px; display: flex; flex-direction: column; background: var(--sky); }
#stage { flex: 1; min-height: 0; width: 100%; display: block; touch-action: pan-y; }
.hero nav { position: absolute; z-index: 1; top: 18px; left: 50%; transform: translateX(-50%); display: flex; background: #fff; border-radius: 30px; padding: 4px; }
.hero nav a { display: flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 24px; color: var(--navy); text-decoration: none; font-weight: 600; font-size: 16px; }
.hero nav a:hover { background: var(--pale); }
.band { background: #fff; padding: 26px max(4vw, calc(50vw - 640px)); display: grid; grid-template-columns: auto minmax(280px, 400px); gap: 24px 48px; align-items: center; justify-content: space-between; }
.band h1 { font-size: clamp(38px, 5.6vw, 84px); }
.band p { font-size: 17px; line-height: 1.4; margin-bottom: 14px; }

/* the big sentence */
.statement { height: 230vh; background: var(--navy); }
.statement p { position: sticky; top: 0; height: 100vh; height: 100svh; display: flex; flex-wrap: wrap; align-content: center; column-gap: 0.24em; padding: 0 max(5vw, calc(50vw - 600px)); color: #fff; font-size: clamp(42px, 7.6vw, 112px); font-weight: 700; letter-spacing: -0.045em; line-height: 1.02; }
.statement span { opacity: 0.2; transition: opacity 0.3s; }
.statement .on { opacity: 1; }

/* headings slide up, the sample system grows */
.part h2, .part .lead { transition: opacity 0.7s, transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); }
.part .lead { transition-delay: 0.1s; }
.part .wait { opacity: 0; transform: translateY(44px); }

/* the road */
.road { background: var(--navy); color: #fff; }
.view { position: sticky; top: 0; height: 100vh; height: 100svh; min-height: 560px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
.view h2 { padding: 0 max(5vw, calc(50vw - 600px)); }
.track { display: flex; width: max-content; padding: 6vh 12vw 40px max(5vw, calc(50vw - 600px)); will-change: transform; }
.track article { width: min(470px, 78vw); padding-right: 50px; }
.year { display: block; font-size: clamp(54px, 7vw, 100px); font-weight: 700; letter-spacing: -0.05em; line-height: 1.05; color: var(--sky); margin-bottom: 14px; }
.next .year { color: #ffc83d; }
.track .place { color: #b9d3e6; margin: 2px 0 10px; }
.track a { color: #fff; font-weight: 600; display: inline-block; padding: 9px 0; }
.line { height: 116px; border-bottom: 6px dashed #4c7190; position: relative; }
#car { position: absolute; left: 0; bottom: -5px; will-change: transform; }
.wheel { transform-box: fill-box; transform-origin: center; }

/* parts of the page */
.part { padding: clamp(80px, 11vw, 150px) max(5vw, calc(50vw - 600px)); }
.part.blue { background: var(--pale); }
.intro { display: grid; gap: 18px; margin-bottom: 44px; }
.facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; margin-top: 36px; }
.facts p { color: var(--grey); margin-top: 4px; }
.small { font-size: 15px; color: var(--grey); margin-top: 14px; }

/* NGO-IMS sample */
.app { display: grid; grid-template-columns: 210px 1fr; background: #fff; border-radius: 22px; overflow: hidden; box-shadow: 0 30px 70px -34px rgba(11, 60, 100, 0.55); }
.app aside { background: #2a5e41; color: #fff; padding: 24px 14px; display: flex; flex-direction: column; gap: 6px; }
.app aside b { padding: 0 12px 14px; }
.app aside button { border: 0; background: none; text-align: left; min-height: 46px; padding: 0 12px; border-radius: 10px; }
.app aside [aria-pressed=true] { background: #fff; color: #2a5e41; font-weight: 600; }
.net { margin-top: auto; }
.net::before { content: ""; display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #8fe0ab; margin-right: 9px; }
.net.off::before { background: #ffce5c; }
.app main { padding: clamp(20px, 3vw, 36px); min-height: 470px; }
.add { display: grid; grid-template-columns: 1.4fr 1fr auto; gap: 12px; align-items: end; margin: 18px 0 14px; }
.add label { font-size: 15px; color: var(--grey); }
.add input, .add select { display: block; width: 100%; height: 48px; margin-top: 4px; border: 1px solid #bccbd6; border-radius: 10px; background: #fff; color: var(--navy); padding: 0 12px; font-size: 17px; }
.app .go { min-height: 48px; border: 0; border-radius: 10px; background: #2a5e41; color: #fff; padding: 0 24px; font-weight: 600; }
.app .lt { min-height: 44px; border: 1px solid #bccbd6; border-radius: 10px; background: #fff; padding: 0 16px; }
#warning { display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; background: #fff3d6; border-radius: 12px; padding: 14px 16px; margin-bottom: 10px; }
#message { min-height: 1.6em; color: #2a5e41; font-weight: 500; }
#familyList { list-style: none; margin: 8px 0 0; padding: 0; }
#familyList li { display: grid; grid-template-columns: 84px 1.4fr 1fr; gap: 12px; padding: 13px 0; border-top: 1px solid #e2eaef; }
#familyList .new { animation: arrive 0.6s; }
@keyframes arrive { from { background: #d9efdd; transform: translateY(-8px); } }

/* lesson and programmes */
.two { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 5vw, 72px); align-items: start; }
.panel { background: var(--pale); border-radius: 26px; padding: clamp(22px, 3vw, 38px); }
.blue .panel { background: #fff; }
#question { display: block; font-size: 25px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; min-height: 2.4em; margin-top: 12px; }
.box { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.box button { border: 0; border-radius: 14px; background: #fff; padding: 8px 0 12px; font-size: 15px; font-weight: 600; transition: transform 0.18s; }
.box button:hover { transform: translateY(-6px); }
.box i { display: block; font-style: normal; color: var(--grey); font-weight: 500; }
.box svg { display: block; width: 76%; max-width: 58px; margin: 6px auto; }
.box .ok { background: #c9efd6; }
.box .no { animation: shake 0.3s; }
@keyframes shake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
.rows { margin: 0; }
.rows div { display: grid; grid-template-columns: 170px 1fr; gap: 0 24px; padding: 17px 0; border-top: 1px solid var(--line); }
.rows dt { color: var(--grey); }
.rows dt b { display: block; color: var(--navy); }
.rows dd { margin: 0; }
.rows dd b { display: block; }

/* memory experiment */
.lab { display: grid; grid-template-columns: 1.25fr 1fr; gap: clamp(28px, 4vw, 60px); }
#cardText { font-size: clamp(25px, 3.3vw, 44px); font-weight: 700; letter-spacing: 0.06em; line-height: 1.25; min-height: 2.5em; display: flex; align-items: center; flex-wrap: wrap; column-gap: 0.5em; overflow-wrap: anywhere; }
#timer { height: 6px; border-radius: 4px; background: var(--pale); margin: 14px 0 20px; overflow: hidden; }
#timer i { display: block; height: 100%; width: 0; background: var(--blue); }
.lab input { width: 100%; height: 56px; border: 1px solid #bccbd6; border-radius: 12px; padding: 0 16px; font-size: 21px; letter-spacing: 0.08em; text-transform: uppercase; margin: 6px 0 12px; }
.bar { margin-top: 20px; }
.bar p { display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 7px; }
.bar div { height: 34px; border-radius: 9px; background: var(--pale); overflow: hidden; }
.bar i { display: block; height: 100%; width: 0; background: var(--sky); transition: width 0.9s; }
.bar + .bar i { background: var(--blue); }
#result { margin-top: 24px; min-height: 5em; }

/* end */
.tools { list-style: none; display: flex; flex-wrap: wrap; gap: 10px; padding: 0; margin: 56px 0 0; }
.tools li { background: var(--pale); border-radius: 22px; padding: 8px 18px; font-weight: 500; }
.end { background: var(--navy); color: #fff; }
.end .mail { display: block; color: #fff; font-size: clamp(21px, 3.6vw, 46px); font-weight: 700; letter-spacing: -0.03em; margin: 26px 0 30px; overflow-wrap: anywhere; }

@media (max-width: 820px) {
  .band { grid-template-columns: 1fr; gap: 10px; padding: 20px; }
  .hero nav { top: 12px; }
  .hero nav a { padding: 0 12px; font-size: 15px; }
  .two, .lab, .facts { grid-template-columns: 1fr; }
  .facts { gap: 20px; }
  .app { grid-template-columns: 1fr; }
  .app aside { flex-direction: row; flex-wrap: wrap; padding: 14px; }
  .app aside b { width: 100%; padding-bottom: 4px; }
  .net { margin: 0 0 0 auto; }
}
@media (max-width: 520px) {
  .add { grid-template-columns: 1fr; }
  .rows div { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  * { animation: none !important; transition: none !important; }
  .statement { height: auto; }
  .statement span { opacity: 1; }
  .view { position: static; }
  .track { overflow-x: auto; width: auto; }
}
`;

function addStyle() {
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&display=swap";
  document.head.append(font);

  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);
}
