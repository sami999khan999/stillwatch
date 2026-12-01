// === Floating player window ===
// Opened by the popup's Floating player (Alt+F). It hosts the real player:
// the background hands playback over to the YouTube frame in this window
// (and stops its own), so nothing depends on the popup or a YouTube tab.
// Chrome only lets picture-in-picture start from a click in the frame that
// owns the video, so the "Float on top" button sits inside that frame
// (player-frame.js); once the video floats, this window tucks itself away.
// Closing the floating video closes the window, and the background player
// takes over at the same spot, paused.

(() => {
  const $ = (id) => document.getElementById(id);
  const frame = $("yt");
  const YT = "https://www.youtube.com";
  const setState = (s) => (document.body.dataset.state = s);
  const thisWindow = () => new Promise((r) => chrome.windows.getCurrent((w) => r(w)));
  let videoId = null;
  // The title always starts with "Floating player", so a window manager can
  // match this window (to float and pin it, e.g. a Hyprland window rule).
  const setTitle = (t) => {
    document.title = t ? `Floating player · ${t}` : "Floating player";
    const bt = $("bar-title");
    if (bt.dataset.title !== undefined) bt.dataset.title = t || "Floating player";
    else bt.textContent = t || "Floating player";
  };

  function connect() {
    const port = chrome.runtime.connect({ name: "float-page" });
    port.onMessage.addListener((msg) => {
      if (msg.type === "load") {
        // A reconnect while the same video plays here mustn't reload it.
        if (msg.video?.id === videoId && frame.src) return;
        videoId = msg.video?.id || null;
        setTitle(msg.video?.title);
        if (videoId) $("poster").src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
        setState("loading");
        frame.src = msg.url;
      } else if (msg.type === "hosting") {
        setTitle(msg.video?.title);
      } else if (msg.type === "stop") {
        window.close(); // nothing to play, or the player was stopped
      }
    });
    // The background restarts now and then; reconnect so it knows we're here.
    port.onDisconnect.addListener(() => setTimeout(connect, 500));
  }

  // From the player frame.
  window.addEventListener("message", async (e) => {
    if (e.origin !== YT || e.source !== frame.contentWindow) return;
    const what = e.data?.yttFloat;
    if (what === "ready") {
      if (document.body.dataset.state === "loading") setState("ready");
    } else if (what === "floating") {
      setState("floating");
      // Tucked away while the video floats. Some window managers can't
      // minimize (Hyprland): the window then stays small, showing the note.
      const w = await thisWindow();
      if (w) chrome.windows.update(w.id, { state: "minimized" }).catch(() => {});
    } else if (what === "left") {
      // From the floating video's "back to tab" button this window comes
      // back into view, so it stays; closed with ✕, it's still tucked away,
      // so it closes too (the background takes the sound back).
      setTimeout(async () => {
        const w = await thisWindow();
        if (!w || w.state === "minimized" || document.visibilityState === "hidden") window.close();
        else setState("ready");
      }, 300);
    } else if (what === "error") {
      $("error-text").textContent = e.data.message || "Chrome didn't allow it. Click the button on the video again.";
      setState("error");
    }
  });
  frame.addEventListener("load", () => fitBar());
  frame.addEventListener("load", () => setTimeout(() => document.body.dataset.state === "loading" && setState("ready"), 4000));

 // ─── The bar: drag to move, ✕ to close ───
  // Moving goes through chrome.windows (a page can't move its own window).
  // Windows, macOS and X11 follow it; Wayland compositors decide positions
  // themselves (on Hyprland: Super + drag).
  const bar = $("bar");
  // Windows and macOS give this window a title bar of their own (it moves and
  // closes it) and can minimize it, so Chrome's float on top tucks it away.
  // On Linux there may be no title bar at all (tiling Wayland compositors,
  // where the window's size can't be measured from here either) and no
  // minimizing: there this bar shows, and the window is the floating player
  // itself (a window rule can float and pin it), without the float-on-top
  // button, which would leave this window behind.
  const plat = navigator.userAgentData?.platform || navigator.platform || "";
  const ownBar = /linux/i.test(plat) && !/cros|chrome ?os/i.test(plat + navigator.userAgent);
  const fitBar = () => {
    document.body.classList.toggle("own-bar", ownBar);
    frame.contentWindow?.postMessage({ yttFloat: ownBar ? "hide-pip" : "show-pip" }, YT);
  };
  fitBar();
  let drag = null;
  // On Linux, a helper program (tools/float-host) moves it through Hyprland,
  // following the cursor; without it, chrome.windows below.
  let host = null;
  let hostOk = ownBar;
  function hostPort() {
    if (host || !hostOk) return host;
    try {
      host = chrome.runtime.connectNative("com.ytt.float_host");
    } catch {
      hostOk = false;
      return null;
    }
    host.onMessage.addListener((m) => { if (m && m.ok === false && !m.hello) moveHint(); });
    host.onDisconnect.addListener(() => {
      void chrome.runtime.lastError;
      host = null;
      hostOk = false; // not installed (or not Hyprland): chrome.windows from now on
    });
    return host;
  }
  hostPort();
  bar.addEventListener("pointerdown", async (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    bar.setPointerCapture(e.pointerId);
    bar.classList.add("dragging");
    const h = hostPort();
    if (h) {
      drag = { host: true };
      h.postMessage({ cmd: "start" });
      return;
    }
    const w = await thisWindow();
    if (!w) return;
    drag = { id: w.id, x: e.screenX, y: e.screenY, left: w.left, top: w.top, frame: 0, checked: false };
  });
  // Wayland compositors don't let apps move windows: the request does
  // nothing. Say how to move it there instead of looking broken.
  let hintTimer = 0;
  function moveHint() {
    const t = $("bar-title");
    const was = t.dataset.title ?? t.textContent;
    t.dataset.title = was;
    t.textContent = "Can't move it from here: hold Super and drag the window";
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => { t.textContent = t.dataset.title; delete t.dataset.title; }, 4000);
  }
  bar.addEventListener("pointermove", (e) => {
    if (!drag || drag.host || drag.frame) return;
    const { screenX, screenY } = e;
    drag.frame = requestAnimationFrame(() => {
      if (!drag) return;
      drag.frame = 0;
      const d = drag;
      const left = Math.round(d.left + screenX - d.x), top = Math.round(d.top + screenY - d.y);
      chrome.windows.update(d.id, { left, top }).then((w) => {
        // Once per drag, after a real move was asked for: did it happen?
        if (d.checked || Math.abs(left - d.left) + Math.abs(top - d.top) < 12) return;
        d.checked = true;
        if (w.left === d.left && w.top === d.top) {
          moveHint();
          if (drag === d) drag = null;
        }
      }).catch(() => {});
    });
  });
  const endDrag = () => {
    bar.classList.remove("dragging");
    if (drag?.host) host?.postMessage({ cmd: "end" });
    drag = null;
  };
  bar.addEventListener("pointerup", endDrag);
  bar.addEventListener("pointercancel", endDrag);
  $("close").addEventListener("click", () => window.close());

  $("back").addEventListener("click", () => frame.contentWindow?.postMessage({ yttFloat: "exit" }, YT));
  $("dismiss").addEventListener("click", () => setState("ready"));

  connect();
})();
