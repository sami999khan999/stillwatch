// === Extension popup: overview, YouTube browsing, background player ===

const $ = (id) => document.getElementById(id);
const send = (msg) => chrome.runtime.sendMessage(msg).catch(() => ({}));

function fmtClock(s) {
  s = Math.floor(s || 0);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const mm = h ? String(m).padStart(2, "0") : m;
  return `${h ? h + ":" : ""}${mm}:${String(sec).padStart(2, "0")}`;
}
function fmtSpan(s) {
  const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m}m`;
}
function dayKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

// ─── Tabs ───
document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => showView(tab.dataset.view)),
);
function showView(name) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === name));
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${name}`));
  if (name === "player") refreshPlayer();
}

// ─── Video row ───
function videoRow(video, actions) {
  const row = el("div", "item");
  const img = el("img");
  img.src = video.thumbnail || `https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`;
  img.loading = "lazy";
  const meta = el("div", "meta");
  meta.append(el("div", "title", video.title), el("div", "sub", [video.channel, video.extra].filter(Boolean).join(" · ")));
  const acts = el("div", "acts");
  for (const [label, title, fn] of actions) {
    const b = el("button", "btn mini", label);
    b.title = title;
    b.addEventListener("click", fn);
    acts.append(b);
  }
  row.append(img, meta, acts);
  return row;
}
const standardActions = (v) => [
  ["♪", "Play in background", () => playAudio(v)],
  ["▶", "Watch here", () => watchHere(v)],
  ["+", "Add to queue", () => send({ action: "PLAYER_ENQUEUE", video: v })],
];

// ─── Overview ───
async function renderOverview() {
  const { ytt_history: history = {} } = await chrome.storage.local.get("ytt_history");
  const today = history[dayKey(new Date())] || { watchTime: 0, videos: [] };
  $("ov-today").textContent = fmtSpan(today.watchTime || 0);
  $("ov-videos").textContent = today.videos.length;

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({ d, t: history[dayKey(d)]?.watchTime || 0 });
  }
  $("ov-avg").textContent = fmtSpan(days.reduce((a, x) => a + x.t, 0) / 7);
  const max = Math.max(60, ...days.map((x) => x.t));
  $("ov-chart").replaceChildren(
    ...days.map(({ d, t }, i) => {
      const bar = el("div", "bar" + (i === 6 ? " today" : ""));
      const fill = el("i");
      fill.style.height = `${(t / max) * 100}%`;
      bar.title = fmtSpan(t);
      bar.append(fill, el("span", "", d.toLocaleDateString(undefined, { weekday: "narrow" })));
      return bar;
    }),
  );

  const byChannel = {};
  for (const v of today.videos) byChannel[v.channelName] = (byChannel[v.channelName] || 0) + (v.watchedDuration || 0);
  const top = Object.entries(byChannel).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $("ov-channels").replaceChildren(
    ...(top.length
      ? top.map(([name, t]) => {
          const li = el("li");
          li.append(el("span", "", name), el("span", "", fmtSpan(t)));
          return li;
        })
      : [el("li", "sub", "Nothing watched yet today.")]),
  );

  const recent = Object.keys(history)
    .sort()
    .reverse()
    .flatMap((k) => [...history[k].videos].sort((a, b) => (b.lastUpdated || 0) - (a.lastUpdated || 0)))
    .filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i)
    .slice(0, 8)
    .map((v) => ({ id: v.id, title: v.title, channel: v.channelName, thumbnail: v.thumbnail, extra: fmtSpan(v.watchedDuration || 0) }));
  $("ov-recent").replaceChildren(...recent.map((v) => videoRow(v, standardActions(v))));
}

// ─── Browse (scrapes YouTube's own page data; no API key needed) ───
function textOf(t) {
  if (!t) return "";
  if (typeof t === "string") return t;
  return t.simpleText || t.content || (t.runs || []).map((r) => r.text).join("");
}
function collectVideos(root) {
  const out = [];
  const seen = new Set();
  (function walk(o) {
    if (!o || typeof o !== "object" || out.length >= 30) return;
    if (Array.isArray(o)) return o.forEach(walk);
    const vr = o.videoRenderer;
    if (vr?.videoId && !seen.has(vr.videoId)) {
      seen.add(vr.videoId);
      out.push({
        id: vr.videoId,
        title: textOf(vr.title),
        channel: textOf(vr.ownerText || vr.shortBylineText),
        extra: [textOf(vr.lengthText), textOf(vr.shortViewCountText || vr.viewCountText)].filter(Boolean).join(" · "),
      });
      return;
    }
    const lv = o.lockupViewModel;
    if (lv?.contentId && lv.contentType === "LOCKUP_CONTENT_TYPE_VIDEO" && !seen.has(lv.contentId)) {
      seen.add(lv.contentId);
      const md = lv.metadata?.lockupMetadataViewModel;
      const rows = md?.metadata?.contentMetadataViewModel?.metadataRows || [];
      out.push({
        id: lv.contentId,
        title: textOf(md?.title),
        channel: textOf(rows[0]?.metadataParts?.[0]?.text),
        extra: (rows[1]?.metadataParts || []).map((p) => textOf(p.text)).join(" · "),
      });
      return;
    }
    Object.values(o).forEach(walk);
  })(root);
  return out;
}
async function fetchYouTube(url) {
  const html = await (await fetch(url, { credentials: "include" })).text();
  const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  return m ? collectVideos(JSON.parse(m[1])) : [];
}
async function loadResults(url, emptyText) {
  const box = $("results");
  box.replaceChildren(el("div", "empty", "Loading…"));
  try {
    const vids = await fetchYouTube(url);
    box.replaceChildren(...(vids.length ? vids.map((v) => videoRow(v, standardActions(v))) : [el("div", "empty", emptyText)]));
  } catch (e) {
    box.replaceChildren(el("div", "empty", "Couldn't reach YouTube."));
  }
}
$("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("search-input").value.trim();
  if (q) loadResults(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, "No results.");
});

// Inline player: the real YouTube watch page in a frame (player-frame.js runs
// inside it and reports to the background, which takes over playback if the
// popup closes mid-video).
const main = document.querySelector("main");
let embedOpen = false;
function watchHere(v) {
  embedOpen = true;
  showView("browse");
  $("embed").src = `https://www.youtube.com/watch?v=${v.id}&ytt_frame=popup`;
  $("watch-here").classList.remove("hidden");
  main.scrollTop = 0;
}
async function closeEmbed() {
  if (!embedOpen) return;
  embedOpen = false;
  await send({ action: "PLAYER_EMBED_CLOSED" }); // closed on purpose: no handoff
  $("embed").src = "about:blank";
  $("watch-here").classList.add("hidden");
}
$("embed-close").addEventListener("click", closeEmbed);
$("embed-audio").addEventListener("click", async () => {
  await send({ action: "PLAYER_HANDOFF" });
  await closeEmbed();
  showView("player");
});

// ─── Player ───
async function playAudio(v) {
  await closeEmbed(); // don't play the same thing twice
  await send({ action: "PLAYER_PLAY", video: v });
  showView("player");
}

let seeking = false;
async function refreshPlayer() {
  const s = (await send({ action: "PLAYER_STATUS" })) || {};
  const current = s.queue?.[s.index];
  const live = s.active && !s.loading;
  $("pl-empty").classList.toggle("hidden", !!s.active);
  $("pl-now").classList.toggle("hidden", !s.active);
  if (s.active) {
    const id = (live && s.videoId) || current?.id;
    $("pl-thumb").src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    $("pl-title").textContent = (live && s.title) || current?.title || "Loading…";
    $("pl-channel").textContent = (live && s.channel) || current?.channel || "";
    $("pl-toggle").textContent = live && !s.paused ? "⏸" : "▶";
    $("pl-cur").textContent = fmtClock(s.currentTime);
    $("pl-dur").textContent = fmtClock(s.duration);
    if (!seeking) {
      $("pl-seek").max = Math.max(1, Math.floor(s.duration || 0));
      $("pl-seek").value = Math.floor(s.currentTime || 0);
    }
    if (document.activeElement !== $("pl-vol")) $("pl-vol").value = s.muted ? 0 : s.volume ?? 1;
  }
  $("pl-queue").replaceChildren(
    ...((s.queue || []).length
      ? s.queue.map((v, i) => {
          const row = videoRow(v, [
            ["▶", "Play now", () => playAudio(v)],
            ["✕", "Remove", async () => { await send({ action: "PLAYER_REMOVE", id: v.id }); refreshPlayer(); }],
          ]);
          if (i === s.index) row.classList.add("current");
          return row;
        })
      : [el("div", "empty", "Queue is empty.")]),
  );
}
const cmd = (c) => send({ action: "PLAYER_CMD", ...c }).then(refreshPlayer);
$("pl-toggle").addEventListener("click", () => cmd({ cmd: "toggle" }));
$("pl-back").addEventListener("click", () => cmd({ cmd: "skip", seconds: -10 }));
$("pl-fwd").addEventListener("click", () => cmd({ cmd: "skip", seconds: 10 }));
$("pl-next").addEventListener("click", () => send({ action: "PLAYER_NEXT" }).then(refreshPlayer));
$("pl-prev").addEventListener("click", () => send({ action: "PLAYER_PREV" }).then(refreshPlayer));
$("pl-seek").addEventListener("input", () => { seeking = true; $("pl-cur").textContent = fmtClock($("pl-seek").value); });
$("pl-seek").addEventListener("change", () => { seeking = false; cmd({ cmd: "seek", time: +$("pl-seek").value }); });
$("pl-vol").addEventListener("input", () => send({ action: "PLAYER_CMD", cmd: "volume", volume: +$("pl-vol").value }));
$("pl-show").addEventListener("click", () => send({ action: "PLAYER_SHOW" }));
$("pl-stop").addEventListener("click", () => send({ action: "PLAYER_STOP" }).then(refreshPlayer));

setInterval(() => {
  if ($("view-player").classList.contains("active")) refreshPlayer();
}, 1000);

// ─── Init ───
renderOverview();
loadResults("https://www.youtube.com/", "Search to find videos.");
send({ action: "PLAYER_STATUS" }).then((s) => { if (s?.active) showView("player"); });
