<!-- The images below are designed in HTML + CSS in docs/readme/ and rendered with `node tools/render-readme.js`. -->

<p align="center">
  <img src="assets/readme/hero.webp" alt="Stillwatch: YouTube, without the noise. No ads, no Shorts, a background player, YouTube Music, watch-time stats and sponsor skipping." width="100%">
</p>

<p align="center">
  <a href="#popup"><b>Popup</b></a> &nbsp;·&nbsp;
  <a href="#features"><b>Features</b></a> &nbsp;·&nbsp;
  <a href="#on-youtube"><b>On YouTube</b></a> &nbsp;·&nbsp;
  <a href="#install"><b>Install</b></a> &nbsp;·&nbsp;
  <a href="#shortcuts"><b>Shortcuts</b></a> &nbsp;·&nbsp;
  <a href="#sync"><b>Sync</b></a> &nbsp;·&nbsp;
  <a href="#privacy"><b>Privacy</b></a> &nbsp;·&nbsp;
  <a href="#development"><b>Development</b></a>
</p>

<a id="popup"></a>
<p align="center">
  <img src="assets/readme/popup.webp" alt="The popup: player, search, YouTube Music, playlists, mini player, menu, watch history, analytics, channels, settings, backup and hotkeys" width="100%">
</p>

<a id="features"></a>
<p align="center">
  <img src="assets/readme/features.webp" alt="Features: background player, YouTube Music, no ads, no Shorts, watch-time stats, sponsor skipping, resume, focus mode, GitHub sync, private by default" width="100%">
</p>

<a id="on-youtube"></a>
<p align="center">
  <img src="assets/readme/youtube.webp" alt="On YouTube: a sidebar with history, analytics and channels, opened with Alt+S" width="100%">
</p>

<a id="install"></a>
<p align="center">
  <img src="assets/readme/install.webp" alt="Install: clone the repo, turn on Developer mode in chrome://extensions, then Load unpacked and pick the release folder" width="100%">
</p>

```bash
git clone https://github.com/sami999khan999/stillwatch.git
```

<a id="shortcuts"></a>
<p align="center">
  <img src="assets/readme/shortcuts.webp" alt="Keyboard shortcuts on YouTube, for views, and in the popup; all remappable in Settings → Hotkeys" width="100%">
</p>

<a id="sync"></a>
<p align="center">
  <img src="assets/readme/sync.webp" alt="Sync: create a private GitHub repo, sign in with GitHub, name this browser and test, repeat on other browsers" width="100%">
</p>

<details>
<summary><b>Using your own GitHub App</b> (for your own build)</summary>
<br>

Sign-in uses a GitHub App that can only read and write the contents of the repos you install it on. To register your own at <https://github.com/settings/apps/new>:

- tick **Enable Device Flow**
- untick **Webhook → Active**
- untick **Expire user authorization tokens**
- set **Repository permissions → Contents** to **Read and write**

Install it on the sync repo only, then put its Client ID and slug in `GH_APP` in `src/sync/github-sync.js`.

</details>

<a id="privacy"></a>
<p align="center">
  <img src="assets/readme/privacy.webp" alt="Privacy: local first, no telemetry, the GitHub token stays in the browser, private SponsorBlock lookups, accessible" width="100%">
</p>

<a id="development"></a>
<p align="center">
  <img src="assets/readme/development.webp" alt="Development: node build.js, plain JavaScript with no dependencies, and the project layout" width="100%">
</p>

<p align="center">
  <img src="icons/icon.svg" width="48" alt=""><br>
  <sub>Stillwatch is an independent project, not affiliated with or endorsed by YouTube or Google.</sub>
</p>
