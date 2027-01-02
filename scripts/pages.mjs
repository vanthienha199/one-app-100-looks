// node scripts/pages.mjs          writes the page of every look (looks/<name>/index.html), wall.html, index.html and 404.html, draws each preview.jpg that is missing or older than its look.css, and draws assets/wall.jpg again when the wall has other tiles
// node scripts/pages.mjs --check  fails if one of these files is missing or is not what this script writes; needs no browser
import { spawnSync } from "node:child_process"; import { existsSync, readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { lint } from "@google/design.md/linter";
import { folders, install, prompt, read, repo, root, site } from "./shared.mjs"; import { average, draw, fault, size, wallFault, weight } from "./preview.mjs";

const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const list = a => a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0];

// what a page says about a look: all of it stands in DESIGN.md, only the source of the fonts is read from look.css
function facts(folder) {
  const { name, description, colors, typography } = lint(read(folder, "DESIGN.md")).designSystem, colours = new Map();
  if (!name || !description || !colors?.size || !typography?.size || !existsSync(join(root, "looks", folder, "look.css"))) { console.error(`pages: looks/${folder} is not finished. This says what is wrong: npm run look -- ${folder}`); process.exit(1); }
  for (const [token, { hex }] of colors) colours.set(hex, [...colours.get(hex) || [], token]); // one swatch for one colour, with all its names
  const fonts = [...new Set([...typography.values()].map(t => t.fontFamily).filter(Boolean))];
  const loaded = [...read(folder, "look.css").matchAll(/[?&]family=([^:&"')]+)/g)].map(m => decodeURIComponent(m[1]).replaceAll("+", " "));
  const sentence = description.match(/^.*?[.!?](?=\s|$)/)?.[0] || description;
  return { folder, name, sentence, description, colours, google: fonts.filter(f => loaded.includes(f)), system: fonts.filter(f => !loaded.includes(f)) };
}

// what a chat or a search engine shows of a shared link
const card = ({ title, text, path, image, type, size: [width, height], alt }) => `<title>${esc(title)}</title>
<meta name="description" content="${esc(text)}">
<link rel="canonical" href="${site}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="one-app-100-looks">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(text)}">
<meta property="og:url" content="${site}${path}">
<meta property="og:image" content="${site}${image}">
<meta property="og:image:type" content="${type}">
<meta property="og:image:width" content="${width}">
<meta property="og:image:height" content="${height}">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(text)}">
<meta name="twitter:image" content="${site}${image}">
<meta name="twitter:image:alt" content="${esc(alt)}">`;

// Wide windows have two dark rows on top and the app below them. Phones have the name on top, the app, and the button where the thumb is. A phone on its side is low: there the app comes first, and the sentences wait.
const style = `*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;display:grid;grid-template:"all step name what" minmax(48px,auto) "use use use use" auto "app app app app" minmax(300px,1fr)/auto auto auto minmax(0,1fr);background:#141414;color:#eee;font:13px/1.4 ui-monospace,Menlo,Consolas,monospace}
a,summary,button{color:inherit;font:inherit;cursor:pointer}a{text-underline-offset:3px}:focus-visible{outline:2px solid #eee;outline-offset:2px}
header{display:contents}h1,h2,p,ul,pre{margin:0}
.all{grid-area:all;display:flex;align-items:center;gap:8px;padding:0 16px}.all svg{fill:currentColor}
.step{grid-area:step;display:flex;gap:8px;align-items:center}.step a{display:grid;place-items:center;width:40px;height:36px;border:1px solid #444;text-decoration:none;font-size:16px}
h1{grid-area:name;align-self:center;padding-left:24px;font-size:16px;line-height:1.2}.what{grid-area:what;align-self:center;margin:4px 16px;color:#bbb;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.use{grid-area:use;position:relative;display:flex;align-items:center;gap:8px 20px;padding:4px 16px 12px}.use>p{flex:1;color:#bbb}.done+p{color:#eee}
.copy{flex:none;min-width:19ch;height:40px;padding:0 14px;border:0;background:#eee;color:#141414;font-weight:700}
.step a,.copy,summary{transition:background-color .15s,color .15s}.step a:hover,summary:hover{background:#333}.copy:hover{background:#fff}.copy:active{background:#bbb}
summary{display:flex;align-items:center;min-height:36px;padding:0 12px;border:1px solid #444;list-style:none}summary::-webkit-details-marker{display:none}summary::after{content:"+";margin-left:1ch}[open]>summary::after{content:"\\2212"}
.panel{position:absolute;z-index:1;top:100%;right:16px;width:min(600px,100% - 32px);max-height:calc(100vh - 128px);max-height:calc(100dvh - 128px);overflow:auto;overscroll-behavior:contain;padding:20px 20px 24px;border:1px solid #444;background:#1c1c1c;overflow-wrap:anywhere}
h2{margin:24px 0 8px;font-size:13px}h2:first-child{margin-top:0}pre,#prompt{padding:12px;background:#0c0c0c;font:inherit;white-space:pre-wrap}pre+p,p+pre{margin-top:8px}ul+p,p+ul{margin-top:16px}
ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;padding:0;list-style:none}li{display:grid;grid-template-columns:40px 1fr;gap:10px;align-items:center;color:#bbb}li i{height:40px;border:1px solid #555;forced-color-adjust:none}li b{display:block;color:#eee}
main{grid-area:app;position:relative;overflow:hidden;border-top:1px solid #333}iframe,main img{position:absolute;top:0;left:0;width:100%;height:100%;border:0;object-fit:contain;transform-origin:0 0}
@media(max-width:960px){.use{flex-wrap:wrap}.use>p{flex:1 0 100%;order:-1}noscript+a{margin-left:auto}}
@media(max-height:500px){body{grid-template-rows:48px auto minmax(200px,1fr)}.what{display:none}.copy:not(.done)+p{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media(max-width:760px) and (min-height:501px){body{grid-template:"all name step" 48px "what what what" auto "app app app" minmax(240px,1fr) "use use use" auto/auto minmax(0,1fr) auto;font-size:clamp(11px,3.4vw,13px)}
.all{min-height:44px;padding:0 12px}h1{padding:0;text-align:center;font-size:14px}.step{gap:4px;padding-right:4px}.step a{width:44px;height:44px;border:0;font-size:18px}.what{margin:0 12px 8px}
main{border-bottom:1px solid #333}.use{gap:0 4px;padding:8px min(12px,3vw)}.use>p{padding-bottom:8px}.copy{flex:1 0 100%;height:48px}
.use>a{display:flex;align-items:center;min-height:44px;margin:0;padding-right:min(12px,2vw)}details{margin-left:auto}summary{min-height:44px;padding:0;border:0;text-decoration:underline;text-underline-offset:3px}summary:hover{background:none}
.panel{top:auto;bottom:100%;left:0;right:0;width:auto;max-height:70vh;max-height:70dvh;border-width:1px 0}}`;
const bare = `.copy,.copy+p,iframe{display:none}.use noscript{flex:1 1 300px}`; // without JavaScript: no button, and a picture instead of the app, which needs it

const hint = "Want your app to look like this? Copy the prompt and paste it into your coding agent.", pasted = "Now paste it into your coding agent, in the folder of your app.";
// Every look is made for two widths, 390 and 1200 pixels, and it was measured that all of them hold up to 600. So the app is never drawn at a width between 600 and 1200 or below 390: it is drawn at one of these three and scaled to the frame.
// After the press a shorter sentence stands beside the button. It keeps the height of the longer one, so that the app below does not jump.
const script = `const $=s=>document.querySelector(s),copy=$(".copy"),hint=$(".copy+p"),more=$("details"),app=$("iframe"),box=$("main");let timer;
const fit=()=>{const W=box.clientWidth,H=box.clientHeight,w=W<390?390:W<=600||W>=1200?W:W<900&&H>400?600:1200;
app.style.cssText=w===W?"":"width:"+w+"px;height:"+H*w/W+"px;transform:scale("+W/w+")"};
fit();new ResizeObserver(fit).observe(box);
const say=(button,text,done)=>{hint.style.minHeight=done?hint.getBoundingClientRect().height+"px":"";copy.textContent=button;hint.textContent=text;copy.classList.toggle("done",done)};
copy.onclick=async()=>{const text=$("#prompt");clearTimeout(timer);
try{await navigator.clipboard.writeText(text.textContent)}
catch{more.open=true;getSelection().selectAllChildren(text);if(!document.execCommand("copy"))return say("Copy the prompt","Your browser did not allow it. The prompt is marked: copy it from there.",true)}
say("Copied",${JSON.stringify(pasted)},true);timer=setTimeout(say,8000,"Copy the prompt",${JSON.stringify(hint)},false)};
const close=()=>{more.open=false},key=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
if(e.key==="Escape")close();
const to={ArrowLeft:"prev",ArrowRight:"next"}[e.key];
if(to&&!e.target.closest?.("input:not([type=checkbox]),textarea,select"))location.href=$("[rel="+to+"]").href};
addEventListener("keydown",key);
const wire=()=>{try{app.contentWindow.addEventListener("keydown",key);app.contentWindow.addEventListener("pointerdown",close)}catch{}};
wire();app.onload=wire;`; // at once as well, because the app may be there before this script

// The app keeps its tasks in the browser, and all looks share them. Somebody who deleted every task would see empty looks for ever, so an empty list starts again with the seven tasks when a page opens.
const again = `<script>try{if(localStorage.getItem("one-app-100-looks")==="[]")localStorage.removeItem("one-app-100-looks")}catch{}</script>`;

const page = (look, prev, next) => {
  const { folder, name, sentence, description, colours, google, system } = look, hexes = [...colours.keys()], alt = `The to-do app in the look ${name}`;
  const icon = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2'>${[0, 1, 2, 3].map(i => `<path fill='${hexes[i % hexes.length]}' d='M${i % 2} ${i >> 1}h1v1h-1z'/>`).join("")}</svg>`;
  const step = (to, other, sign, key) => `<a rel="${to}" href="../${other.folder}/" aria-label="${to === "prev" ? "Previous" : "Next"} look: ${esc(other.name)}" title="${esc(other.name)} (${key} arrow key)">${sign}</a>`;
  return `<!DOCTYPE html>
<!-- Written by scripts/pages.mjs from the DESIGN.md next to it. Do not change it by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${card({ title: `${name}, a DESIGN.md look for your app`, text: `${sentence} Copy one prompt and ask your coding agent to restyle your own app with this look.`, path: `looks/${folder}/`, image: `looks/${folder}/preview.jpg`, type: "image/jpeg", size, alt })}
<meta name="theme-color" content="#141414">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}">
<style>
${style}
</style>
<noscript><style>${bare}</style></noscript>
${again}
</head>
<body>
<header>
<a class="all" href="../../wall.html#${folder}"><svg width="13" height="13" aria-hidden="true"><path d="M0 0h5v5H0zM8 0h5v5H8zM0 8h5v5H0zM8 8h5v5H8z"/></svg>All looks</a>
<h1>${esc(name)}</h1>
<p class="what">${esc(sentence)}</p>
<nav class="step" aria-label="Other looks">${step("prev", prev, "&larr;", "left")}${step("next", next, "&rarr;", "right")}</nav>
</header>
<section class="use" aria-label="Use this look">
<button class="copy" type="button">Copy the prompt</button>
<p role="status">${hint}</p>
<noscript><p>Want your app to look like this? The prompt for your coding agent is under &ldquo;Prompt, install, colours&rdquo;.</p></noscript>
<a href="${repo}/blob/main/looks/${folder}/DESIGN.md">DESIGN.md</a>
<a href="${repo}">GitHub</a>
<details>
<summary>Prompt, install, colours</summary>
<div class="panel">
<h2>The prompt</h2>
<p id="prompt">${esc(prompt(folder))}</p>
<h2>Or install all looks as a skill</h2>
<p>In Claude Code:</p>
<pre>${install.claude.map(esc).join("\n")}</pre>
<p>For other coding agents that read skills:</p>
<pre>${install.others.map(esc).join("\n")}</pre>
<p>Then ask: &ldquo;Restyle this page with the ${folder} look.&rdquo;</p>
<h2>Colours and fonts</h2>
<p>${esc(description)}</p>
<ul>
${[...colours].map(([hex, names]) => `<li><i style="background:${hex}"></i><span><b>${hex}</b>${esc(names.join(", "))}</span></li>`).join("\n")}
</ul>
<p>${[google.length && `${esc(list(google))} from Google Fonts.`, system.length && `${esc(list(system))}, ${system.length > 1 ? "system fonts" : "a system font"}.`].filter(Boolean).join(" ")}</p>
</div>
</details>
</section>
<main>
<iframe src="../../app.html?look=${folder}" title="${esc(alt)}"></iframe>
<noscript><img src="preview.jpg" alt="${esc(alt)}"></noscript>
</main>
<script>
${script}
</script>
</body>
</html>
`;
};

// The wall, the start page that leads to it, and the page that GitHub Pages shows for an address that does not exist. Phones and tablets see the previews on the wall, because the running app would be too small to read there.
const looks = folders.map(facts), at = i => looks[(i + looks.length) % looks.length];
const count = `${folders.length} looks`;
const top = card({ title: `One app, ${count}`, text: `One small to-do app, drawn in ${count}. Pick one, copy its prompt, and your coding agent restyles your own app with it.`, path: "wall.html", image: "assets/social-preview.png", type: "image/png", size: [1280, 640], alt: "A plain page with the orders of a bakery, and the same page after a coding agent gave it the bakery-box look" });
const same = (name, folder) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === folder; // otherwise the name of the folder stands beside the name
const tile = ({ folder, name }) => `<a id="${folder}" href="looks/${folder}/"><figure><div class="f"><iframe src="app.html?look=${folder}" loading="lazy" title="${esc(name)}" tabindex="-1"></iframe><img src="looks/${folder}/preview.jpg" width="${size[0]}" height="${size[1]}" loading="lazy" alt=""></div><figcaption>${esc(name)}${same(name, folder) ? "" : ` <small>${folder}</small>`}</figcaption></figure></a>`;
const wall = `<!DOCTYPE html>
<!-- Written by scripts/pages.mjs. Do not change it by hand. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${top}
<style>body{margin:0;padding:16px;background:#141414;color:#eee;font:13px/1.4 ui-monospace,Menlo,Consolas,monospace}main{display:grid;grid-template-columns:repeat(auto-fill,240px);gap:12px;justify-content:center}
a{color:inherit;text-decoration:none}a:focus-visible,a:hover,a:target{outline:2px solid #eee;outline-offset:3px}main a{scroll-margin:30vh}figure{margin:0}.f{width:240px;height:180px;overflow:hidden;background:#fff}iframe{width:1200px;height:900px;border:0;transform:scale(.2);transform-origin:0 0;pointer-events:none}.f img{display:none}figcaption{padding:4px 0}small{color:#bbb;font-size:inherit;white-space:nowrap}
header{max-width:720px;margin:8px auto 24px;text-align:center}h1{margin:0 0 8px;font-size:22px}header p{margin:0}header a{text-decoration:underline}
@media(max-width:560px),(pointer:coarse){main{grid-template-columns:repeat(auto-fill,minmax(clamp(130px,30vw,260px),1fr));gap:16px 12px}.f{width:auto;height:auto;background:#222}iframe{display:none}.f img{display:block;width:100%;height:auto}figcaption{font-size:12px}}</style>
${again}</head><body>
<header><h1>One app, ${count}</h1><p>Every tile is the same small to-do app in another look. Open a tile to see it at full size and to copy the prompt that gives your own app this look. <a href="${repo}">All files are on GitHub</a>.</p></header><main>
${looks.map(tile).join("\n")}
</main></body></html>
`;
const start = `<!DOCTYPE html>
<!-- Written by scripts/pages.mjs. Do not change it by hand. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${top}
<meta http-equiv="refresh" content="0; url=wall.html"></head>
<body><p><a href="wall.html">One app, ${count}</a></p></body></html>
`;
const lost = `<!DOCTYPE html>
<!-- Written by scripts/pages.mjs. Do not change it by hand. Its links are full addresses, because it is shown at any depth. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>There is no page at this address</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;box-sizing:border-box;padding:24px;background:#141414;color:#eee;font:15px/1.5 ui-monospace,Menlo,Consolas,monospace}main{max-width:600px}h1{margin:0 0 8px;font-size:22px;line-height:1.2}p{margin:0}a{color:inherit;text-underline-offset:3px}a:focus-visible{outline:2px solid #eee;outline-offset:2px}</style></head>
<body><main><h1>There is no page at this address</h1><p>The name of the look may be spelt another way. <a href="${site}wall.html">See all ${count}</a> or <a href="${repo}">open the project on GitHub</a>.</p></main></body></html>
`;

const files = { "index.html": start, "wall.html": wall, "404.html": lost, ...Object.fromEntries(looks.map((look, i) => [`looks/${look.folder}/index.html`, page(look, at(i - 1), at(i + 1))])) };
const stale = Object.keys(files).filter(f => !existsSync(join(root, f)) || readFileSync(join(root, f), "utf8") !== files[f]);
const heavy = () => weight(folders) > average * folders.length && `the previews have ${weight(folders)} bytes together and may have ${average * folders.length}`;

if (process.argv.includes("--check")) {
  const problems = [...stale.map(f => `${f} is ${existsSync(join(root, f)) ? "not what scripts/pages.mjs writes" : "missing"}. Run: node scripts/pages.mjs`), ...folders.map(fault), heavy(), wallFault()].filter(Boolean);
  for (const p of problems) console.error("page check: " + p);
  if (problems.length) process.exit(1);
  console.log(`page check: ${looks.length} looks have their page and their preview (${weight(folders)} bytes together), and the wall shows all of them`);
} else {
  for (const f of stale) writeFileSync(join(root, f), files[f]);
  const missing = folders.filter(fault);
  if (missing.length) await draw(missing).catch(e => console.error("pages: " + e.message));
  const old = wallFault(); if (old) spawnSync(process.execPath, [join(root, "scripts/wall.mjs")], { stdio: "inherit" });
  const problems = [...folders.map(fault), heavy(), wallFault()].filter(Boolean);
  for (const p of problems) console.error("pages: " + p);
  if (problems.length) process.exit(1);
  console.log(`wrote ${stale.length} of ${Object.keys(files).length} pages and drew ${missing.length} of ${folders.length} previews`);
}
