{
const D = window.SITE;
const $ = id => document.getElementById(id);
const e = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd = (a, b) => a + Math.random() * (b - a);
const shown = list => list.filter(x => x.show !== false);
const palettes = [["#8b5cf6","#16e0bd"],["#ff4d6d","#ffd23f"],["#16e0bd","#0e7490"],["#ffd23f","#ff4d6d"],["#8b5cf6","#ff4d6d"]];
const ecgSvg = '<svg viewBox="0 0 300 120"><path fill="none" stroke="#fff" stroke-width="5" d="M0 60H70L82 60L90 30L102 100L114 10L126 85L134 60H300"/></svg>';

/* hero */
$("lead").textContent = D.lead;
$("portraitImg").src = D.portrait;
/* portrait tilts toward the pointer */
const pf = $("portrait");
pf.addEventListener("pointermove", ev => { const r = pf.getBoundingClientRect(); const x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5; pf.style.transform = `rotate(-3deg) perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`; });
pf.addEventListener("pointerleave", () => { pf.style.transform = ""; });
$("li").href = D.linkedin;

/* name scramble */
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+";
document.querySelectorAll(".scramble").forEach((el, k) => {
  const final = el.dataset.text; let frame = 0;
  const run = () => {
    el.textContent = final.split("").map((ch, i) => i < frame / 3 ? ch : chars[Math.floor(Math.random() * chars.length)]).join("");
    if (frame++ < final.length * 3) requestAnimationFrame(run); else el.textContent = final;
  };
  setTimeout(run, 200 + k * 350);
});

/* heart rate wobble */
setInterval(() => { $("hr").textContent = 68 + Math.floor(Math.random() * 9); }, 1400);

/* marquee */
const m = D.marquee.map(t => `<span>${e(t)}</span><span>✦</span>`).join("");
$("marq").innerHTML = m + m;

/* count-up */
const counter = (el, to, suffix) => {
  let n = 0; const step = Math.max(1, Math.round(to / 40));
  const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n + (n === to ? suffix : ""); if (n === to) clearInterval(t); }, 30);
};
$("stats").innerHTML = D.stats.map(([n, s, l]) => `<div class="stat reveal"><strong data-n="${n}" data-s="${e(s)}">0</strong><span>${e(l)}</span></div>`).join("");

/* training deck */
const trainings = shown(D.training);
$("deck").innerHTML = trainings.map((t, i) => {
  const p = palettes[i % palettes.length];
  const first = t.photos && t.photos[0];
  const front = first
    ? `<img src="${e(first.src)}" alt="${e(t.place)}" loading="lazy">`
    : `<div class="noimg" style="position:absolute;inset:0;--c1:${p[0]};--c2:${p[1]}">${ecgSvg}</div>`;
  const more = t.photos && t.photos.length ? `<span class="count">${t.photos.length} photo${t.photos.length > 1 ? "s" : ""}</span>` : "";
  return `<div class="card3d reveal" tabindex="0" role="button" aria-label="${e(t.place)}, flip for details" data-i="${i}" style="transform:rotate(${rnd(-4, 4).toFixed(1)}deg)">
    <div class="flip">
      <div class="face front">${front}<span class="num">0${i + 1}</span><span class="when">${e(t.when)}</span><h3>${e(t.place)}</h3>${more}</div>
      <div class="face back"><h3>${e(t.role)}</h3><div class="org">${e(t.place)}</div><div class="when">${e(t.when)}</div>
        <ul>${t.points.map(x => `<li>${e(x)}</li>`).join("")}</ul>
        ${t.photos && t.photos.length ? `<button class="see" data-i="${i}">See photos</button>` : ""}
        <div class="tags">${(t.tags || []).map(g => `<span>${e(g)}</span>`).join("")}</div></div>
    </div></div>`;
}).join("");
$("deck").addEventListener("click", ev => {
  const see = ev.target.closest(".see");
  if (see) { ev.stopPropagation(); openLB(trainings[+see.dataset.i]); return; }
  const c = ev.target.closest(".card3d"); if (c) c.classList.toggle("on");
});
$("deck").addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.classList.contains("card3d")) { ev.preventDefault(); ev.target.classList.toggle("on"); } });
const deckStep = dir => $("deck").scrollBy({ left: dir * 360, behavior: "smooth" });
document.querySelector(".prev").onclick = () => deckStep(-1);
document.querySelector(".next").onclick = () => deckStep(1);

/* moments collage: a random mix of every training photo */
const pool = [];
trainings.forEach(t => (t.photos || []).forEach((p, k) => { if (!/certificates\//.test(p.src)) pool.push({ t, k }); }));
shown(D.honors).forEach(h => { if (h.photo && /honors\//.test(h.photo) && !/all-certificates/.test(h.photo)) pool.push({ t: { place: h.title, role: h.by, when: "", photos: [{ src: h.photo, caption: h.by }] }, k: 0 }); });
const shapes = ["tall", "wide", "", "", "big", "", "tall", "", "wide"];
const deal = () => {
  const pick = pool.slice().sort(() => Math.random() - .5).slice(0, 9);
  $("collage").innerHTML = pick.map((m, i) => `<button class="moment ${shapes[i]}" data-i="${pool.indexOf(m)}" style="--r:${rnd(-5, 5).toFixed(1)}deg;--d:${(i * .07).toFixed(2)}s">
    <img src="${e(m.t.photos[m.k].src)}" alt="${e(m.t.photos[m.k].caption)}" loading="lazy"><span>${e(m.t.place.split(",")[0])}</span></button>`).join("");
};
deal();
$("shuffle").onclick = () => { $("collage").classList.add("out"); setTimeout(() => { deal(); $("collage").classList.remove("out"); }, 280); };
$("collage").addEventListener("click", ev => { const b = ev.target.closest(".moment"); if (!b) return; const m = pool[+b.dataset.i]; openLB(m.t, m.k); });

/* spotlight */
const S = D.spotlight;
if (S) {
  $("spotTitle").textContent = S.title; $("spotPlace").textContent = S.place;
  $("spotText").innerHTML = S.text.map(p => `<p>${e(p)}</p>`).join("");
  $("spotPics").innerHTML = S.photos.map((p, i) => `<img class="sp${i}" src="${e(p)}" alt="${e(S.title)}" loading="lazy">`).join("") + '<span class="bubble b1"></span><span class="bubble b2"></span><span class="bubble b3"></span><span class="o2">O₂</span>';
} else { $("spotlight").remove(); }

/* honors wall */
const honors = shown(D.honors);
$("wall").innerHTML = honors.map((h, i) => `<button class="polaroid reveal" data-i="${i}" style="transform:rotate(${rnd(-6, 6).toFixed(1)}deg)">
  <div class="pic">${h.photo ? `<img src="${e(h.photo)}" alt="${e(h.title)}" loading="lazy">` : "✦"}</div>
  <h3>${e(h.title)}</h3><span>${e(h.by)}</span></button>`).join("");
$("wall").addEventListener("click", ev => {
  const b = ev.target.closest(".polaroid"); if (!b) return;
  const h = honors[+b.dataset.i]; if (!h.photo) return;
  openLB({ place: h.title, role: h.by, when: "", points: [], photos: [{ src: h.photo, caption: "" }] });
});

/* projects */
const projects = shown(D.projects);
$("proj").innerHTML = projects.map((p, i) => {
  const ph = p.photos || [];
  return `<article class="proj reveal${ph.length ? " has" : ""}" data-i="${i}" ${ph.length ? 'tabindex="0" role="button"' : ""}>
  <div class="pic">${ph.length ? `<img src="${e(ph[0].src)}" alt="${e(p.name)}" loading="lazy">${ph.length > 1 ? `<span class="count">${ph.length} photos</span>` : ""}` : e(p.name.split(" ").map(w => w[0]).join("").slice(0, 3))}</div>
  <div class="body"><h3>${e(p.name)}</h3><b>${e(p.sub)}</b><p>${e(p.text)}</p></div></article>`;
}).join("");
const openProj = el => { const p = projects[+el.dataset.i]; if (p.photos && p.photos.length) openLB({ place: p.name, role: p.sub, when: "", photos: p.photos }); };
$("proj").addEventListener("click", ev => { const a = ev.target.closest(".proj.has"); if (a) openProj(a); });
$("proj").addEventListener("keydown", ev => { const a = ev.target.closest(".proj.has"); if (a && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); openProj(a); } });

/* skills */
$("skl").innerHTML = D.skills.map(([h, l]) => `<div class="reveal"><h3>${e(h)}</h3><div class="chips">${l.map(s => `<span>${e(s)}</span>`).join("")}</div></div>`).join("");

/* academy (always last) */
const A = D.academy;
$("acText").textContent = A.text;
$("acLink").href = A.link;
const floatColors = ["var(--sun)", "var(--teal)", "var(--hot)"];
const floatPos = ["top:-14px;right:8%", "top:45%;left:-12px", "bottom:-10px;left:30%"];
$("shots").innerHTML = A.shots.map(s => `<div class="shot"><div class="bar"><i></i><i></i><i></i></div><img src="${e(s)}" alt="BoUdex Academy website" loading="lazy"></div>`).join("")
  + A.floats.map((f, i) => `<span class="float" style="${floatPos[i % 3]};background:${floatColors[i % 3]};animation-delay:-${i}s">${e(f)}</span>`).join("");
$("acStats").innerHTML = A.stats.map(([n, s, l]) => `<div class="counter"><b data-n="${n}" data-s="${e(s)}">0</b><span>${e(l)}</span></div>`).join("");
$("acTags").innerHTML = A.tags.map(t => `<span>${e(t)}</span>`).join("");

/* contact */
$("contactBox").innerHTML = `<a href="mailto:${e(D.email)}">${e(D.email)}</a><span>${e(D.phone)}</span><a href="${e(D.linkedin)}">LinkedIn</a>`;

/* reveal + counters on scroll */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  en.target.querySelectorAll("[data-n]").forEach(x => { if (!x.dataset.done) { x.dataset.done = 1; counter(x, +x.dataset.n, x.dataset.s); } });
  io.unobserve(en.target);
}), { threshold: .15 });
document.querySelectorAll(".reveal, .counters").forEach(x => io.observe(x));

/* lightbox */
const lb = $("lightbox"); let lbItem = null, lbI = 0;
const lbShow = () => {
  const ph = lbItem.photos[lbI];
  const im = lb.querySelector("img"); im.classList.remove("pop"); void im.offsetWidth; im.src = ph.src; im.alt = ph.caption || lbItem.place; im.classList.add("pop");
  lb.querySelector(".lb-info").innerHTML = `<h3>${e(lbItem.place)}</h3><p><b>${e(lbItem.role)}</b></p>${lbItem.when ? `<p>${e(lbItem.when)}</p>` : ""}${ph.caption ? `<p class="cap">${e(ph.caption)}</p>` : ""}<p>${lbI + 1} / ${lbItem.photos.length}</p>`;
};
function openLB(item, start) { lbItem = item; lbI = start || 0; lbShow(); lb.hidden = false; lb.classList.toggle("single", lbItem.photos.length < 2); lb.querySelector(".close").focus(); }
lb.querySelector(".close").onclick = () => { lb.hidden = true; };
lb.querySelector(".lb-prev").onclick = () => { lbI = (lbI - 1 + lbItem.photos.length) % lbItem.photos.length; lbShow(); };
lb.querySelector(".lb-next").onclick = () => { lbI = (lbI + 1) % lbItem.photos.length; lbShow(); };
addEventListener("keydown", ev => {
  if (lb.hidden) return;
  if (ev.key === "Escape") lb.hidden = true;
  if (ev.key === "ArrowRight") lb.querySelector(".lb-next").click();
  if (ev.key === "ArrowLeft") lb.querySelector(".lb-prev").click();
});

/* cursor glow */
const glow = $("glow");
addEventListener("pointermove", ev => { glow.style.left = ev.clientX + "px"; glow.style.top = ev.clientY + "px"; });

/* background ECG line */
const cv = $("ecg"), cx = cv.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let x0 = 0;
const draw = () => {
  cv.width = cv.clientWidth; cv.height = cv.clientHeight;
  cx.strokeStyle = "#16e0bd"; cx.lineWidth = 2; cx.beginPath();
  const h = cv.height / 2;
  for (let x = 0; x < cv.width; x += 2) {
    const p = (x + x0) % 260;
    let y = h;
    if (p > 100 && p < 110) y = h - 25; else if (p >= 110 && p < 118) y = h + 30; else if (p >= 118 && p < 128) y = h - 40; else if (p >= 128 && p < 136) y = h + 12;
    x ? cx.lineTo(x, y) : cx.moveTo(x, y);
  }
  cx.stroke(); x0 += 2;
  if (!still) requestAnimationFrame(draw);
};
draw();
}
