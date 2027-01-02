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
body { margin: 0; background: #fff; color: var(--navy); font: 18px/1.55 "Albert Sans", system-ui, sans-serif; overflow-x: clip; }
h1, h2, h3, p { margin: 0; }
h1, h2 { font-family: "Bricolage Grotesque", "Albert Sans", sans-serif; font-weight: 800; letter-spacing: -0.035em; line-height: 1; text-wrap: balance; }
h1 { font-size: clamp(46px, 6.6vw, 92px); }
h2 { font-size: clamp(30px, 4.6vw, 62px); }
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

/* menu */
.menu { position: fixed; z-index: 5; top: 14px; left: 50%; transform: translateX(-50%); display: flex; background: #fff; border-radius: 30px; padding: 4px; box-shadow: 0 8px 30px -14px rgba(11, 34, 54, 0.5); }
.menu a, .menu button { display: flex; align-items: center; min-height: 44px; padding: 0 17px; border: 0; border-radius: 24px; background: none; color: var(--navy); text-decoration: none; font-weight: 600; font-size: 16px; }
.menu a:hover, .menu button:hover { background: var(--pale); }

/* the story: the screen stays still while the page scrolls */
.story { height: 520vh; background: var(--sky); }
.screen { position: sticky; top: 0; height: 100vh; height: 100lvh; overflow: hidden; }
#stage { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: pan-y; }
.chapter { position: absolute; left: 4vw; bottom: 40px; width: clamp(360px, 26vw, 540px); padding: 26px 28px 24px; background: #fff; opacity: 0; visibility: hidden; pointer-events: none;
  clip-path: polygon(0 2%, 9% 0, 22% 1.6%, 38% 0, 55% 2%, 71% 0.3%, 86% 1.8%, 100% 0, 99.2% 21%, 100% 44%, 99% 68%, 100% 99%, 84% 98%, 67% 100%, 49% 98.4%, 30% 100%, 14% 98.2%, 0 100%, 0.9% 73%, 0 48%, 1% 24%); }
.chapter h1, .chapter h2 { font-size: clamp(27px, 2.1vw, 44px); margin-bottom: 8px; }
.chapter p { font-size: clamp(17px, 1.05vw, 22px); line-height: 1.4; margin-bottom: 16px; }
.chapter .btn { pointer-events: auto; background: var(--navy); color: #fff; }
.hint { display: inline-flex; align-items: center; gap: 28px; font-weight: 600; }
.hint::before { content: ""; width: 14px; height: 14px; border-radius: 50%; background: var(--navy); animation: rub 1.8s ease-in-out infinite; }
@keyframes rub { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(16px); } }
.dots { position: absolute; right: 18px; top: 50%; transform: translateY(-50%); display: grid; gap: 10px; }
.dots i { width: 8px; height: 8px; border-radius: 8px; background: #fff; border: 1px solid var(--navy); transition: height 0.3s; }
.dots .now { height: 30px; background: #ffc83d; }
.motion { position: fixed; z-index: 4; left: 50%; top: 74px; transform: translateX(-50%); white-space: nowrap; min-height: 46px; padding: 0 20px; border: 0; border-radius: 30px; background: #ffc83d; color: var(--navy); font-weight: 600; box-shadow: 0 8px 30px -12px rgba(11, 34, 54, 0.6); }

/* boxes */
dialog { width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; color: var(--navy); background: #fff; overflow-y: auto; overscroll-behavior: contain; }
dialog[open] { animation: rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1); }
@keyframes rise { from { transform: translateY(70px); opacity: 0; } }
dialog .part { min-height: 100%; padding-top: 84px; padding-bottom: 60px; }
.close { position: fixed; z-index: 2; top: 14px; right: 16px; min-height: 46px; padding: 0 22px; border: 0; border-radius: 30px; background: var(--navy); color: #fff; font-weight: 600; }

/* things that slide up */
.wait { opacity: 0; transform: translateY(50px); }
.slide { transition: opacity 0.7s, transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1); }

/* the road */
.road { background: var(--navy); color: #fff; }
.view { position: sticky; top: 0; height: 100vh; height: 100svh; min-height: 560px; padding-top: 72px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
.view h2 { padding: 0 max(5vw, calc(50vw - 600px)); }
.track { display: flex; width: max-content; padding: 3.5vh 12vw 14px max(5vw, calc(50vw - 600px)); will-change: transform; }
.track article { width: min(470px, 78vw); padding-right: 50px; }
.year { display: block; font-size: clamp(54px, 7vw, 100px); font-weight: 700; letter-spacing: -0.05em; line-height: 1.05; color: var(--sky); margin-bottom: 14px; }
.next .year { color: #ffc83d; }
.track .place { color: #b9d3e6; margin: 2px 0 10px; }
.track a { color: #fff; font-weight: 600; display: inline-block; padding: 9px 0; }
.line { height: min(34vh, 400px); border-bottom: 6px dashed #4c7190; position: relative; overflow: hidden; }
#walker { position: absolute; left: 0; bottom: 0; width: auto; height: 97%; transform-origin: 50% 100%; will-change: transform; }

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
.end { position: relative; overflow: hidden; }
.me { position: absolute; right: max(3vw, calc(50vw - 620px)); bottom: -6px; width: min(38%, 430px); }
.end .mail { display: block; color: #fff; font-size: clamp(21px, 3.6vw, 46px); font-weight: 700; letter-spacing: -0.03em; margin: 26px 0 30px; overflow-wrap: anywhere; }

@media (max-width: 820px) {
  .menu { top: 10px; }
  .menu a, .menu button { padding: 0 11px; font-size: 15px; }
  .chapter { left: 14px; right: 14px; width: auto; bottom: calc(100lvh - 100svh + 16px); padding: 20px 22px 18px; }
  .chapter h1, .chapter h2 { font-size: 27px; margin-bottom: 6px; }
  .chapter p { font-size: 16px; margin-bottom: 12px; }
  .dots { right: 12px; top: 34%; }
  .two, .lab, .facts { grid-template-columns: 1fr; }
  .facts { gap: 20px; }
  .me { position: relative; right: auto; bottom: auto; width: 78%; margin: -20px 0 26px -4%; }
  .app { grid-template-columns: 1fr; }
  .app aside { flex-direction: row; flex-wrap: wrap; padding: 14px; }
  .app aside b { width: 100%; padding-bottom: 4px; }
  .net { margin: 0 0 0 auto; }
}
@media (max-width: 520px) {
  .add { grid-template-columns: 1fr; }
  .rows div { grid-template-columns: 1fr; }
}
/* "calm" is added when the phone or laptop asks for less motion (motion.js) */
.calm { scroll-behavior: auto; }
.calm * { animation: none !important; transition: none !important; }
.calm .view { position: static; height: auto; padding: 90px 0 0; }
.calm .track { width: auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 44px 30px; padding-right: 22px; }
.calm .track article { width: auto; padding: 0; }
`;

function addStyle() {
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Gochi+Hand&display=swap";
  document.head.append(font);

  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);
}
