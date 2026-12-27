const $ = (q) => document.querySelector(q), sky = $("#sky"), film = $("#film"), filmButton = $("#film-button");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, save = navigator.connection?.saveData;

// the moon: how much of the night has gone
let waiting = false;
const night = () => {
  waiting = false;
  const room = document.documentElement.scrollHeight - innerHeight;
  sky.style.setProperty("--night-gone", room > 0 ? Math.min(1, scrollY / room).toFixed(4) : 0);
  sky.classList.toggle("on", scrollY > innerHeight * 0.6);
};
addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(night); } }, { passive: true });
addEventListener("resize", night);
night();

// the film: plays only while it can be seen, and never by itself for people who ask for less motion or less data
let wanted = !calm && !save;
const show = () => { filmButton.classList.toggle("off", !wanted); filmButton.setAttribute("aria-label", wanted ? "Pause the film" : "Play the film"); };
const play = () => film.play().catch(() => { wanted = false; show(); });
filmButton.addEventListener("click", () => { wanted = !wanted; wanted ? play() : film.pause(); show(); });
new IntersectionObserver(([e]) => { if (e.isIntersecting && wanted) play(); else film.pause(); }).observe(film);
show();

// one swing you can play: the picture waits at the two moments that matter
const stage = $("#stage"), swing = $("#swing"), cue = $("#cue"), text = $("#how-text");
const HOLD = 1.47, LET = 2.40, END = 3.86;   // seconds in the film: just before he catches, just before he lets go, off the picture
const PATH = [[0, 22], [1.47, 43], [1.67, 45], [2, 56], [2.33, 67], [2.57, 72], [3, 80], [3.33, 88], [3.9, 100]];   // where he is across the picture, for tall screens
let down = false, ready = false, won = false, at = "hold", seen = false;
const say = (word, x, y) => { cue.hidden = !word; cue.textContent = word; cue.dataset.x = x; cue.style.setProperty("--y", y + "%"); place(); };
const span = () => { const w = stage.clientWidth, h = stage.clientHeight, full = Math.max(w, h * 16 / 9); return [w, full]; };   // the film is wider than a tall stage
const pan = (x) => { const [w, full] = span(); return full <= w + 1 ? 50 : Math.max(0, Math.min(100, (x / 100 * full - w * 0.42) / (full - w) * 100)); };
const place = () => { const [w, full] = span(), f = parseFloat(stage.style.getPropertyValue("--follow")) || 50; if (cue.dataset.x) cue.style.setProperty("--x", Math.min(w - 90, Math.max(90, cue.dataset.x / 100 * full - (full - w) * f / 100)) + "px"); };
const follow = () => { const t = swing.currentTime; let i = 1; while (i < PATH.length - 1 && PATH[i][0] < t) i++; const [a, x0] = PATH[i - 1], [b, x1] = PATH[i]; stage.style.setProperty("--follow", pan(x0 + (x1 - x0) * Math.min(1, Math.max(0, (t - a) / (b - a)))) + "%"); place(); };
const roll = () => { say("", 0, 0); swing.play().then(watch).catch(() => {}); };
const watch = () => {
  follow();
  const t = swing.currentTime;
  if (at === "hold" && t >= HOLD) { at = "let"; if (!down) { swing.pause(); say("Hold", 61, 42); return; } }
  if (at === "let" && t >= LET) { at = "fly"; if (down) { swing.pause(); say("Let go", 72, 44); return; } }
  if (t >= END || swing.ended) { over(); return; }
  if (!swing.paused) requestAnimationFrame(watch);
};
const over = () => { swing.pause(); if (!won) { won = true; text.textContent = "That is the whole game. It gets harder."; } stage.classList.add("again"); setTimeout(() => { at = "hold"; swing.currentTime = calm ? HOLD - 0.05 : 0; stage.classList.remove("again"); if (seen) roll(); }, 420); };
const start = () => { if (ready) return; ready = true; swing.preload = "auto"; swing.load(); swing.addEventListener("loadeddata", () => { if (calm) { swing.currentTime = HOLD - 0.05; } roll(); }, { once: true }); };
const press = () => { if (down) return; down = true; stage.classList.add("held"); if (!ready) start(); else if (swing.paused && !stage.classList.contains("again") && at === "let") roll(); };
const release = () => { if (!down) return; down = false; stage.classList.remove("held"); if (swing.paused && at === "fly") roll(); };
stage.addEventListener("pointerdown", (e) => { if (e.button === 0) { stage.setPointerCapture(e.pointerId); press(); } });
for (const e of ["pointerup", "pointercancel", "lostpointercapture"]) stage.addEventListener(e, release);
stage.addEventListener("contextmenu", (e) => e.preventDefault());
stage.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } });
stage.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); release(); } });
stage.addEventListener("blur", release);
addEventListener("resize", follow);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !ready && !save) start(); else if (!seen) swing.pause(); else if (ready && swing.paused && cue.hidden) roll(); }, { threshold: 0.35 }).observe(stage);
follow();

// the five places
const tabs = [...document.querySelectorAll(".rail button")], views = [...document.querySelectorAll(".views img")], line = $("#place-text");
const LINES = ["It starts in the bamboo grove behind his house.", "Then the wetlands, where villages are islands on black water.", "Canals before dawn, on whatever still stands.", "A brick kiln that never sleeps, full of fire and saws.", "And a storm that follows him to the door."];
const pick = (i, focus) => { tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; }); views.forEach((v, k) => { v.loading = "eager"; v.classList.toggle("on", k === i); }); line.textContent = LINES[i]; if (focus) tabs[i].focus(); };
tabs.forEach((t, i) => { t.tabIndex = i ? -1 : 0; t.addEventListener("click", () => pick(i)); t.addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + 5) % 5, true); } }); });

$("#copy").addEventListener("click", async (e) => {
  try { await navigator.clipboard.writeText($("#sum").textContent); e.target.textContent = "Copied"; }
  catch { getSelection().selectAllChildren($("#sum")); e.target.textContent = "Selected"; }
  setTimeout(() => { e.target.textContent = "Copy"; }, 1800);
});
